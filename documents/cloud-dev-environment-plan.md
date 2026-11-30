# Cloud dev environment — sessions from the mobile app

**Status: plan, researched 2026-11-28, nothing set up yet; postponed
(2026-11-30) behind the library performance work.** Goal: start and continue
Claude Code sessions on this repo, `trivalibs/` included, in an Anthropic cloud
VM (Claude Code on the web), so that work can be driven from the Claude mobile
app. The build lanes of
[done/sketch-dev-build-plan.md](done/sketch-dev-build-plan.md) (done on the
host) have to work there too; the cloud-specific part of that work lives here
(§3.10).

Facts below come from the cloud docs (sources at the end). Anything marked
**unverified** the docs do not cover; phase 0 tests it.

---

## 1. What a cloud session gets

| Area        | Cloud VM                                                                                                                                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| machine     | fresh VM per session, Ubuntu 24.04 x86_64, ~4 vCPU / 16 GB / 30 GB, scripts run as root, no shell for the user                                                                                                  |
| present     | OpenJDK 21, Node 22, bun, npm, git, gh, Docker, Chrome for Testing (`CHROME_PATH`), chromedriver                                                                                                                |
| missing     | scala-cli, coursier, Metals, GPU, any port forwarding or preview of a served page                                                                                                                               |
| bun         | installed, but "known proxy compatibility issues for package fetching"                                                                                                                                          |
| network     | default **Limited + package managers**: Maven Central, `github.com`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`, npm are allowed; `scala-cli.virtuslab.org`, `get-coursier.io` not |
| setup       | environment **setup script** runs once, before Claude starts; if it finishes in ~5 min the filesystem is **snapshotted** and reused ~7 days, rebuilt when the script or the network list changes                |
| hooks       | `SessionStart` hooks from the **repo's** `.claude/settings.json` run every session, resumed ones too; `CLAUDE_CODE_REMOTE=true` only in the cloud                                                               |
| git         | fresh clone of the GitHub remote at the session branch; GitHub goes through a proxy that serves only the repos **attached to the session** (403 otherwise, even for public repos); only branch pushes           |
| submodules  | **unverified** — not mentioned anywhere in the docs                                                                                                                                                             |
| MCP         | committed `.mcp.json` is loaded; `localhost` servers on the host are out of reach                                                                                                                               |
| host config | `~/.claude/` (user settings, hooks, global `CLAUDE.md`, auto-memory) does **not** reach the cloud                                                                                                               |
| timeouts    | 2 min per command (10 on request, then background), idle VMs pause and can be reclaimed                                                                                                                         |

From the phone: the Code tab of the Claude app starts and continues cloud
sessions. `claude --teleport <id>` pulls a cloud session into a local terminal
later (needs a clean git state and the branch pushed).

---

## 2. Gaps in this repo

1. **`.claude/` is git-ignored as a whole** (both repos). Settings, hooks,
   skills, agents, commands: none of it is in the clone. A cloud session runs
   with `CLAUDE.md` only.
2. **Project rules live in host memory.** Several auto-memories are repo rules,
   not personal ones: no state-changing git, the trivalibs-vs-sketches
   verification split, keep prettier reflows, test extracted geometry helpers,
   geometry constants are live, sketch loop style. (Metals first is already in
   `CLAUDE.md`, "Navigating Scala code".) The global `~/.claude/CLAUDE.md`
   (terse replies, `Edit` over scripts) is host-only too. Cloud Claude knows
   none of it.
3. **No Metals.** `.mcp.json` is ignored and points at `localhost:33559`, so
   nothing breaks, but neither the compile check of
   [done/sketch-dev-build-plan.md §6](done/sketch-dev-build-plan.md#6-the-agent-loop)
   (Metals `compile-file`) nor symbol navigation is available (§3.8).
4. **Submodule.** Fetch URL is https (fine), push URL is `git@github.com:` (no
   ssh in the VM). Pushing a trivalibs change needs `trivalibs-scala` attached
   to the session.
5. **"No git commands" vs. the cloud.** In a VM, a push is the only way work
   leaves it. The rule needs a cloud exception (§3.7).
6. **No picture.** No GPU, no display, no port forwarding: the user on the phone
   cannot open the dev server.
7. **mtime staleness.** In a fresh clone every file has the checkout time, so
   mtimes say nothing. Solved for the trivalibs jar: it is named by a content
   key (§3.5). Still open for release staleness (`sketches --stale`, the watch
   exit note): §3.10.1.

---

## 3. Design

### 3.1 Environment

Created once at claude.ai/code → environments:

- **Network:** Limited, "Allow package managers" on. No extra domain needed if
  scala-cli comes from GitHub releases.
- **Setup script:** one line, the logic stays versioned in the repo:

  ```bash
  # v1 — bump to force a new snapshot after changing scripts/cloud/setup.sh
  bash scripts/cloud/setup.sh
  ```

  The snapshot is invalidated only by a change to the environment's script text,
  not by a change to the repo file; the version comment is the trigger.

- **Repos:** `sketches-scala` and `trivalibs-scala` both attached
  (**unverified** whether a session can hold two repos and whether that also
  permits `git submodule update`).

### 3.2 `scripts/cloud/setup.sh` (snapshot)

Installs what is slow and stable; everything non-critical ends in `|| true`.
Must stay under ~5 min or nothing is cached.

```bash
#!/usr/bin/env bash
set -euo pipefail
SCALA_CLI_VERSION=1.18.0

curl -fsSL "https://github.com/VirtusLab/scala-cli/releases/download/v${SCALA_CLI_VERSION}/scala-cli-x86_64-pc-linux.gz" \
  | gunzip > /usr/local/bin/scala-cli
chmod +x /usr/local/bin/scala-cli

git submodule update --init --recursive

bun install --frozen-lockfile || npm install --no-save || true

# fill the coursier cache: compiler, Scala.js, linker binary, bloop, deps
mkdir -p ~/.cache/sketches
key=$(bun -e "import { libKey } from './scripts/build.ts'; console.log(libKey())")
scala-cli --power package --library trivalibs/src project.scala \
  -o ~/.cache/sketches/trivalibs-$key.jar -f
scala-cli --power bloop exit || true

apt-get install -y mesa-vulkan-drivers || true   # lavapipe, for §3.6 C

# headless Metals, §3.8
curl -fsSL https://github.com/coursier/coursier/releases/latest/download/cs-x86_64-pc-linux.gz \
  | gunzip > /usr/local/bin/cs
chmod +x /usr/local/bin/cs
cs install --install-dir /usr/local/bin metals-mcp
```

Cold, all from source, this was 42 s on the host (dev-build plan §2.4); with
downloads expect 1–3 min.

### 3.3 `SessionStart` hook (every session)

Committed `.claude/settings.json`, guarded so it does nothing on the host:

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup|resume",
        "hooks": [
          {
            "type": "command",
            "command": "bash \"$CLAUDE_PROJECT_DIR\"/scripts/cloud/session-start.sh"
          }
        ]
      }
    ]
  }
}
```

`session-start.sh`: exit unless `CLAUDE_CODE_REMOTE=true`; init the submodule if
`trivalibs/src` is empty (covers a clone that skipped it); rewrite
`git@github.com:` to `https://github.com/` via `url.<…>.insteadOf` so pushes go
through the proxy; run `scala-cli setup-ide` with the `ide:reset` inputs so
`.bsp/` exists for Metals (§3.8); start bloop in the background so the first
compile does not pay the cold start.

### 3.4 What gets committed

- `.gitignore`: stop ignoring `.claude/` wholesale. Track `settings.json`,
  `skills/`, `agents/`, `commands/`, `hooks/` after reviewing each for host
  paths and secrets; keep `settings.local.json`, `launch.json`,
  `scheduled_tasks.json`, `loop.md` and the rest ignored. Same review for
  `trivalibs/.claude/`.
- No Bash-sandbox config in the committed `settings.json`: the VM is the
  isolation boundary (fresh per session, egress through the proxy), so the
  bubblewrap sandbox and its private-bloop workaround stay host-only, in
  `settings.local.json` or user settings.
- `CLAUDE.md`: promote the repo-rule memories of §2.2 (memory itself stays
  host-local), and add a short **Cloud sessions** section: Metals comes from
  `metals-mcp` and may still be importing at session start (§3.8), scala-cli is
  not sandboxed there (no private bloop dir), the dev server is unreachable, how
  to verify (§3.6), git policy (§3.7).
- `.mcp.json`: tracked, with the cloud Metals entry (§3.8).

### 3.5 Dev lane in the cloud

What [done/sketch-dev-build-plan.md](done/sketch-dev-build-plan.md) already
delivers (its §5.1 and phase 4, done 2026-11-28 to 11-30):

- **Content-keyed jar, done.** The key is a sha256 over paths + contents of
  every `.scala` under `trivalibs/src` plus `project.scala` — the files
  directly, not git trees, so dirty and untracked files count and no git call is
  needed. It names the jar: `dev-out/.lib/trivalibs-<key>.jar`. `libKey()` in
  `scripts/build.ts` computes it; §3.2's setup script calls it inline through
  `bun -e`. Fixes branch switches and checkouts locally too.
- **Prebuilt jar lookup, done.** Before building, `ensureLibJar()` copies
  `~/.cache/sketches/trivalibs-<key>.jar` if present. In a cloud session whose
  trivalibs matches the snapshot, the first build skips the 30,000-line library
  compile (41 s → ~4 s).
- **Every build on the jar, done.** Release lane, dev lane and offline renderers
  all compile against it, so `bun run sketches` after a library change is one
  jar build plus ~5–10 s per sketch (about 2 min for 22) instead of ~15 min.
- **One warm bloop per session.** In the VM scala-cli runs unsandboxed, so the
  "23 s per sandboxed command" of dev-build plan §6 does not apply: after a few
  builds, `bun run sketch:dev <path>` is about as fast as Metals `compile-file`,
  and the fallback while Metals is still importing.
- `sketch:watch` is usable as a background command whose output Claude reads;
  worth it for long tuning runs.
- `smallestmodules` and the Vite plugin have no consumer in the cloud unless
  §3.6 B runs. The release build stays the last step before a push (§3.6 A
  deploys committed `main.js`).

What is left for the build lanes is §3.10.

### 3.6 Seeing the picture from the phone

**A — Cloudflare branch previews (primary, for the user).** Deployment already
runs `vite build` over committed files on every push. Turning on builds for
non-production branches in Cloudflare Workers Builds gives each pushed branch a
preview URL on `workers.dev` (**unverified** for this Worker: it has a custom
domain route; check that preview URLs are enabled). Loop: edit →
`bun run sketch <path>` (release, writes `main.js`) → push `claude/…` → open the
preview on the phone, which has the GPU.

**B — headless Chrome in the VM (for Claude).** Chrome for Testing with WebGPU
on SwiftShader (`--enable-unsafe-webgpu --enable-unsafe-swiftshader`) loads the
sketch from a `vite` server inside the VM, records console errors and a
screenshot (**unverified** that an adapter comes up). Designed as
`bun run sketch:check` in §3.10.2; runnable on the host as well, as a repeatable
version of the dev-linker sweep that was done by hand in the browser on
2026-11-29.

**C — offline renders.** `*.node.scala` renderers via node-webgpu on lavapipe
(**unverified**). Covers sketches that have one; not a general path.

### 3.7 Git in the cloud (decision needed)

Proposal: the no-git rule holds on the host; in the cloud Claude commits and
pushes, but only to `claude/<topic>` branches, never `main`.

- A trivalibs change: same branch name in both repos, trivalibs pushed first,
  then the superproject with the bumped submodule pointer.
- `main.js` only from the release lane.
- The proxy does not restrict branches: protect `main` with a GitHub ruleset on
  both repos.
- The user merges, on GitHub or after `claude --teleport` locally.

### 3.8 Metals in the cloud

Headless `metals-mcp` (standalone since Metals 1.6.6, stdio transport since
1.6.7) gives cloud sessions the same `mcp__metals__*` tools as the host, so the
"Metals first" rule of `CLAUDE.md` holds in both places. The gain is navigation:
`inspect`, `get-docs`, `get-usages`, `get-source`, `glob-search` over trivalibs'
inline / named-tuple API, where grep guesses at what a call site binds to. Not
compile speed: on the session's warm bloop `sketch:dev` is about as fast as
`compile-file`.

- **Install** in `setup.sh` (§3.2): coursier from GitHub releases, then
  `cs install metals-mcp` (Maven Central). Pin the version once phase 0 works.
- **Build import:** `.bsp/scala-cli.json` from `scala-cli setup-ide`
  (`session-start.sh`, §3.3); Metals imports through scala-cli's BSP into bloop,
  the same daemon the sketch builds use (**unverified**: the standalone docs do
  not mention scala-cli).
- **Config:** committed `.mcp.json`, the server named `metals` so tool names
  match the host:

  ```json
  {
    "mcpServers": {
      "metals": { "command": "bash", "args": ["scripts/cloud/metals-mcp.sh"] }
    }
  }
  ```

  `metals-mcp.sh` execs
  `metals-mcp --workspace "$CLAUDE_PROJECT_DIR" --transport stdio` in the cloud
  and exits on the host. The host's HTTP entry for VS Code's Metals moves to
  local scope (`claude mcp add --scope local --transport http metals …`), which
  shadows the project entry of the same name, so the host never starts a second
  Metals that would fight VS Code's over `.metals/` and `.bsp/`.

- **Cost:** the first import compiles the single build target — trivalibs,
  `src/`, every sketch. Estimate 1–3 min cold; until then the tools return
  nothing and `sketch:dev` is the compile check. Whether `.metals/`, `.bsp/` and
  `.scala-build/` carry over via the snapshot is **unverified**; if not, every
  session pays the import in the background. Metals + bloop take a few GB of
  the 16.
- **Fragility:** one broken file anywhere empties the target, same as on the
  host (`CLAUDE.md`, "Navigating Scala code").

### 3.9 Resources (watch, don't pre-empt)

Concern: Metals + bloop + scala-cli + node-webgpu on llvmpipe in one VM. The
docs give approximate ceilings of 4 vCPU / 16 GB / 30 GB and no CPU quota or
throttling; the one enforcement named is memory: "The VM may stop tasks that
need significantly more memory".

- **Memory** (estimate): Metals ~2 GB, bloop 1–3 GB, the rest a few hundred MB
  each — 5–7 GB peak, at risk only when Metals' first import, a cold sketch
  build and the GPU tests run at once.
- **CPU:** close to the host's 4 cores; load costs time, not the task. llvmpipe
  and scalac compete for cores.
- **Time limits** bite first: 2 min foreground (10 on request), then 30 min in
  the background. `bun run sketches` after a trivalibs change is ~2 min since
  every build compiles against the shared jar (§3.5; ~15 min from source): run
  it with the 10 min timeout or in the background.

Nothing is tuned up front. If limits are hit: run the heavy steps one after
another, cap JVM heaps (`--bloop-java-opt`, Metals' JVM options), set
`LP_NUM_THREADS` for llvmpipe.

### 3.10 Build-lane work for the cloud

Moved here from [done/sketch-dev-build-plan.md](done/sketch-dev-build-plan.md)
phase 4 on 2026-11-30 and postponed with the cloud setup. 3.10.1 and 3.10.2 can
be built and tested on the host; the cloud checks wait for phases 0–2 here.

What the cloud changes for the lanes:

- **Fresh clones:** mtime checks say nothing. The jar key handles this (§3.5);
  release staleness does not yet (3.10.1).
- **2-minute command limit:** `bun run sketches` after a library change is about
  2 min on the jar (§3.5, §3.9).
- **No browser for the user, no sandbox, Metals only after its import** (§3.8).
  Seeing the picture needs headless Chrome (3.10.2).

#### 3.10.1 Release staleness by content key

- The release lane writes `sketches/<path>/main.js.key` next to `main.js`, only
  on success, committed with it. Key: sha256 over the sketch's non-`.node.scala`
  sources, `src/**/*.scala` and `libKey()` (trivalibs + `project.scala`), the
  same hashing as `libKey`.
- `releaseStale` (`scripts/build.ts`) compares keys instead of mtimes; a missing
  key file means stale. `--stale` and the watch exit note use it unchanged.
- New `bun run sketches --check`: builds nothing; lists stale sketches and exits
  1 if there are any. The gate before a commit on the host and before a push in
  the cloud (§3.6 A deploys the committed `main.js`).
- The first release build of every sketch writes the 22 key files: one
  `bun run sketches` after this lands.
- Alternative (§5): no key files, ask git whether sources changed since the last
  commit that touched `main.js`. That misses the case the check exists for:
  sources and a stale `main.js` committed together.

#### 3.10.2 `bun run sketch:check` — headless run and screenshot

How Claude sees the picture in the cloud (§3.6 B), and a repeatable dev-linker
sweep on the host.

- `bun run sketch:check <path…> | --all [--release] [--wait <ms>]`, in
  `scripts/check-sketch.ts`.
- Starts its own Vite through `createServer` with the repo's config on a free
  port, and closes it when done. Not the user's dev server; `CLAUDE.md` gets
  that exception spelled out.
- **Lane chosen explicitly, not by newest-wins.** The Vite plugin
  (`vite.config.ts`) gets an option
  (`devSketchBuild({ lane: 'newest' | 'dev' | 'release' })`); the dev server
  keeps `newest`, the check passes `dev` (default: checked casts) or `release`.
  Otherwise a fresh release build would win over the dev build the check is
  meant to test.
- Drives Chrome through a driver (§5) with `CHROME_PATH`, which the cloud sets;
  on the host from the env or a known install path. Flags:
  `--enable-unsafe-webgpu`, plus `--enable-unsafe-swiftshader` where there is no
  GPU.
- For each sketch: load the page, wait (default 3 s), collect `pageerror`,
  console errors and WebGPU `uncapturederror`s through an init script (the same
  hooks as `index.html`'s `?debug`, without loading eruda from the CDN). Save a
  screenshot to `dev-out/<path>/.check.png`, print a table, exit 1 on any error.
- Claude can read the PNG, so a session can check a change visually without the
  user. Only the first frames: interaction-driven states are not reached.
- **Unverified:** a WebGPU adapter on SwiftShader in headless Chrome (cloud),
  and Chrome inside the host's bwrap sandbox (may have to run unsandboxed: a
  local browser on a private port).

#### 3.10.3 Jar cache contract with the setup script

- Interface (done): `libKey()` in `scripts/build.ts` gives the key (from the
  shell: `bun -e "import { libKey } from './scripts/build.ts'; …"`); a jar at
  `~/.cache/sketches/trivalibs-<key>.jar` is copied instead of building. §3.2's
  setup script builds exactly that file.
- `.sjsir` / `.tasty` carry absolute source paths. A snapshot jar built at the
  clone path matches as long as sessions clone to the same path
  (**unverified**); otherwise only positions in stack traces and source maps are
  affected, not the output.
- The key does not cover the scala-cli version; a snapshot rebuilt after a
  scala-cli bump starts with an empty cache anyway.

#### 3.10.4 Agent loop and docs

The cloud column of the dev-build plan's §6:

| Task                     | Host                                         | Cloud                                                                           |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------- |
| does this compile        | Metals `compile-file`                        | Metals `compile-file` (§3.8); `bun run sketch:dev <path>` until it has imported |
| see the picture          | user's browser; `sketch:check` for a sweep   | `bun run sketch:check <path>`, read the PNG                                     |
| before handing back      | `bun run sketch <path>`, `sketches --check`  | same, before the push                                                           |
| long tuning run          | user's `sketch:watch`                        | `sketch:watch` as a background command                                          |
| check a trivalibs change | `bun run check` + `bun run test` (unchanged) | same                                                                            |

- `sketch:watch` in the background: scala-cli's watch stops reacting when its
  stdin hits EOF (seen in the sandbox). `scripts/sketch.ts` pipes stdin and
  keeps the pipe open, so this should work as is; verify in the cloud.
- The `-- --bloop-daemon-dir` passthrough is for the host sandbox only; cloud
  commands pass nothing.
- `CLAUDE.md` "Two build lanes": split the agent notes into host (sandbox
  passthrough) and cloud (above), so §3.4's "Cloud sessions" section can point
  at them. `README.md`: `sketch:check` and `sketches --check`.

Exit: `sketches --check` clean after one release sweep; `sketch:check --all` run
on the host and in the cloud, with timings for both here.

---

## 4. Phases

### Phase 0 — probe

One throwaway session in the default environment. Record here:

- state of `trivalibs/` after the clone; does `git submodule update --init`
  work; can a second repo be attached;
- scala-cli from the GitHub release; time of `bun run sketch rooms/columns` cold
  and warm;
- `bun install` vs. `npm install` behind the proxy;
- WebGPU adapter in headless Chrome; node-webgpu on lavapipe;
- `cs install metals-mcp`, then a stdio `metals-mcp` on the repo: does it import
  the scala-cli build, how long cold, does `.metals/` survive into the next
  session;
- push of a `claude/probe` branch to both repos.

### Phase 1 — repo

`scripts/cloud/setup.sh`, `scripts/cloud/session-start.sh`; `.gitignore` and the
tracked `.claude/` parts (§3.4); `CLAUDE.md` cloud section and promoted rules;
GitHub rulesets.

### Phase 2 — environment

Create it (§3.1), attach both repos, check the setup finishes under 5 min and
the second session starts from the snapshot.

### Phase 3 — Metals

`scripts/cloud/metals-mcp.sh`, tracked `.mcp.json`, host entry moved to local
scope, install in `setup.sh` (§3.8). Exit: a cloud session answers
`mcp__metals__inspect` on a trivalibs symbol; cold import time recorded here.

### Phase 4 — dev lane

Content key, jar lookup and every build on the jar are done (§3.5). Here: the
release staleness key and `sketches --check` (§3.10.1), the cloud agent-loop
docs (§3.10.4); confirm `sketch:dev` as the fallback compile check and the
background `sketch:watch`; timings into a table here.

### Phase 5 — preview

Cloudflare branch previews (§3.6 A). Optionally `bun run sketch:check` (§3.6 B,
§3.10.2).

### Phase 6 — trial from the phone

One real tuning task end to end from the app, branch preview included; list the
friction.

---

## 5. Decisions

Settled 2026-11-29:

- **Metals in the cloud too** (§3.8), via headless `metals-mcp`.
- **Cloud sessions only.** Remote Control (a host session steered from the app)
  is out: everything is set up and tried in cloud environment sessions,
  deliberately.

Open:

1. Git policy in the cloud (§3.7).
2. Which `.claude/` parts get committed (§3.4).
3. Which memories move into `CLAUDE.md` (§2.2).
4. Cloudflare branch previews on (§3.6 A).
5. **Release staleness** (§3.10.1): a committed `main.js.key` per sketch, or a
   git-history check. Recommended: the key files; the git check misses sources
   committed together with a stale `main.js`.
6. **Browser driver for `sketch:check`** (§3.10.2): `puppeteer-core` (one dev
   dependency), raw CDP over Bun's WebSocket (no dependency, more code), or
   Playwright (heavier, ships its own browsers). Recommended: `puppeteer-core`
   with the Chrome already present.

---

## Sources

- [Cloud environments](https://code.claude.com/docs/en/cloud-environments.md)
- [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web.md)
- [Metals MCP](https://scalameta.org/metals/docs/features/mcp),
  [v1.6.6](https://scalameta.org/metals/blog/2026/03/03/osmium),
  [v1.6.7](https://scalameta.org/metals/blog/2026/04/07/osmium)
