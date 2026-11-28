#!/usr/bin/env bun
// Print the content key of the trivalibs jar sources (see `libKey` in
// build.ts). A prebuilt jar at ~/.cache/sketches/trivalibs-<key>.jar is
// picked up by the dev lane instead of compiling the library.

import { libKey } from './build.ts'

console.log(libKey())
