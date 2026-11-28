# Cloud dev environment — sessions from the mobile app

**Status: plan, researched 2026-11-28, nothing set up yet.** Goal: start and
continue Claude Code sessions on this repo, `trivalibs/` included, in an
Anthropic cloud VM (Claude Code on the web), so that work can be driven from the
Claude mobile app. The dev lane of
[sketch-dev-build-plan.md](sketch-dev-build-plan.md), which is being implemented
now, has to work there too.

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
   [sketch-dev-build-plan.md §6](sketch-dev-build-plan.md#6-the-agent-loop)
   (Metals `compile-file`) nor symbol navigation is available (§3.8).
4. **Submodule.** Fetch URL is https (fine), push URL is `git@github.com:` (no
   ssh in the VM). Pushing a trivalibs change needs `trivalibs-scala` attached
   to the session.
5. **"No git commands" vs. the cloud.** In a VM, a push is the only way work
   leaves it. The rule needs a cloud exception (§3.7).
6. **No picture.** No GPU, no display, no port forwarding: the user on the phone
   cannot open the dev server.
7. **mtime staleness.** The planned `ensureLibJar()` compares mtimes. In a fresh
   clone every file has the checkout time, so mtimes say nothing about whether a
   cached jar matches the sources.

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
key=$(bun scripts/lib-key.ts)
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

Inputs for phase 1 of [sketch-dev-build-plan.md](sketch-dev-build-plan.md):

- **Content-keyed jar instead of mtime.** `scripts/lib-key.ts` hashes the git
  tree of `trivalibs/src` (`git rev-parse HEAD:trivalibs/src` inside the
  submodule, or the tree hash of `src`) plus `project.scala`, plus a hash of
  `git diff` when the submodule is dirty. `ensureLibJar()` keeps the key next to
  the jar and rebuilds when it differs. Locally this also fixes branch switches
  and `git checkout`, which bump mtimes without changing content.
- **Prebuilt jar lookup.** Before building, `ensureLibJar()` checks
  `~/.cache/sketches/trivalibs-<key>.jar`. In a cloud session whose trivalibs
  matches the snapshot, the first sketch build skips the 30,000-line library
  compile (41 s → ~4 s).
- **One warm bloop per session.** In the VM scala-cli runs unsandboxed, so the
  "23 s per sandboxed command" of dev-build plan §6 does not apply: after a few
  builds, `bun run sketch:dev <path>` is about as fast as Metals `compile-file`,
  and the fallback while Metals is still importing.
- `sketch:watch` is usable as a background command whose output Claude reads;
  worth it for long tuning runs.
- `smallestmodules` and the Vite plugin have no consumer in the cloud unless
  §3.6 B runs. The release build stays the last step before a push (§3.6 A
  deploys committed `main.js`).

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
screenshot (**unverified** that an adapter comes up). A
`scripts/check-sketch.ts` doing this is also the dev-linker sweep of dev-build
plan §4.4 ("needs a GPU"), runnable on the host as well.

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
  the background. `bun run sketches` after a trivalibs change (~15 min cold)
  only fits in the background.

Nothing is tuned up front. If limits are hit: run the heavy steps one after
another, cap JVM heaps (`--bloop-java-opt`, Metals' JVM options), set
`LP_NUM_THREADS` for llvmpipe.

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

`scripts/cloud/setup.sh`, `scripts/cloud/session-start.sh`,
`scripts/lib-key.ts`; `.gitignore` and the tracked `.claude/` parts (§3.4);
`CLAUDE.md` cloud section and promoted rules; GitHub rulesets.

### Phase 2 — environment

Create it (§3.1), attach both repos, check the setup finishes under 5 min and
the second session starts from the snapshot.

### Phase 3 — Metals

`scripts/cloud/metals-mcp.sh`, tracked `.mcp.json`, host entry moved to local
scope, install in `setup.sh` (§3.8). Exit: a cloud session answers
`mcp__metals__inspect` on a trivalibs symbol; cold import time recorded here.

### Phase 4 — dev lane

Content key and jar lookup (§3.5) as part of dev-build plan phase 1; confirm
`sketch:dev` as the fallback compile check; timings into a table here.

### Phase 5 — preview

Cloudflare branch previews (§3.6 A). Optionally `scripts/check-sketch.ts` (§3.6
B).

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

---

## Sources

- [Cloud environments](https://code.claude.com/docs/en/cloud-environments.md)
- [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web.md)
- [Metals MCP](https://scalameta.org/metals/docs/features/mcp),
  [v1.6.6](https://scalameta.org/metals/blog/2026/03/03/osmium),
  [v1.6.7](https://scalameta.org/metals/blog/2026/04/07/osmium)
