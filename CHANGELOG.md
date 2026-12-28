## [3.13.4](https://github.com/GMOD/tabix-js/compare/v3.13.3...v3.13.4) (2026-12-28)

### Chores

- Require @gmod/bgzf-filehandle 6.8.7, which ends positions with the last block ([b3eb788](https://github.com/GMOD/tabix-js/commit/b3eb788fa6e0e0f2c64a6ef4ba15ffabdf911f1d))

### Refactoring

- Drop closePositions, which @gmod/bgzf-filehandle now does ([a18f3b2](https://github.com/GMOD/tabix-js/commit/a18f3b281beab471a1eaac705bf78a09cc412c62))

## [3.13.3](https://github.com/GMOD/tabix-js/compare/v3.13.2...v3.13.3) (2026-12-26)

### Bug Fixes

- Visit only the bins an index has ([33459b1](https://github.com/GMOD/tabix-js/commit/33459b1a6d211b0efb7bc3da532ecc9d756f9902))
- Read a file that has no BGZF EOF block ([e99324b](https://github.com/GMOD/tabix-js/commit/e99324b54527362d69d59263eb6abd09e590aaf3))
- Return a last line that has no newline ([26683ab](https://github.com/GMOD/tabix-js/commit/26683abfd9ebc2da23206de7a91d0071fd34249d))
- End a SAM record where its CIGAR does ([ab2a842](https://github.com/GMOD/tabix-js/commit/ab2a842b00a8d4150be22205c2a95bdf2061fc73))
- Treat a 1-based position of 0 as the first base ([ceda3f8](https://github.com/GMOD/tabix-js/commit/ceda3f842548bceb9696079fe26c0bab3f5a7322))

### Documentation

- Npm trust needs --allow-publish and npm 11.15 ([ba7cf4a](https://github.com/GMOD/tabix-js/commit/ba7cf4a734dfc96e506ed7c47d6e257cacf8e37c))

## [3.13.2](https://github.com/GMOD/tabix-js/compare/v3.13.1...v3.13.2) (2026-12-10)

### Bug Fixes

- Read the whole header of a file with no records ([df466c9](https://github.com/GMOD/tabix-js/commit/df466c9dafbd37dfcc40017fdcada5139e9afe76))

### Chores

- Drop the vitest benchmarks ([188a7a7](https://github.com/GMOD/tabix-js/commit/188a7a78e45c0d746eef08a9c4d3a41fff3c57af))
- Drop persisted checkout credentials and the publish job's cache ([ad6fbb4](https://github.com/GMOD/tabix-js/commit/ad6fbb446a74e1ea04006cd277bce7d771d98637))

### Documentation

- Drop the ADR and CONTRIBUTING entries from the README docs list ([db84ccc](https://github.com/GMOD/tabix-js/commit/db84ccc31e2bdb41b6e84a38a6c3ef75ff1a8aa2))
- Trusted publishing adds provenance without a --provenance flag ([af8ecf1](https://github.com/GMOD/tabix-js/commit/af8ecf1f899e08b0bb99ec473198fdf72f0e052f))

### Other Changes

- Bump deps, drop unused dev deps and stale ignores ([e89eb3a](https://github.com/GMOD/tabix-js/commit/e89eb3af0f569a663e9d8addeb7d683b97fc3f9d))
- Trim CLAUDE.md to what an agent gets wrong silently ([2dd7752](https://github.com/GMOD/tabix-js/commit/2dd775214222cd832e8498d21f48a021485c45cf))
- Delete CLAUDE.md files whose content the tree already shows ([556ad7f](https://github.com/GMOD/tabix-js/commit/556ad7f7508897e5db11db01d7309be983a59dab))

### Refactoring

- Drop the typecasts and private-field reach-ins in tests ([2062301](https://github.com/GMOD/tabix-js/commit/206230190a309bdc9bd9c5bfa956ebcaf04a4fdb))
- Share the chunk-list parse between TBI and CSI ([974fcd3](https://github.com/GMOD/tabix-js/commit/974fcd3f4074c9c5ee2e6351ddfa13a7476f2720))

### Tests

- Spy on the inflate readChunk actually calls ([31cf3f6](https://github.com/GMOD/tabix-js/commit/31cf3f652fda8dce1e776ae02f53f3ffa15e38a0))
- Restore console.warn after the out-of-range query test ([a6c7ed5](https://github.com/GMOD/tabix-js/commit/a6c7ed5dd44b750caaa3398f827e95a4da3bd76f))

## [3.13.1](https://github.com/GMOD/tabix-js/compare/v3.13.0...v3.13.1) (2026-10-30)

### Bug Fixes

- Scan only the wanted chunk's span of a cached container ([21f7f30](https://github.com/GMOD/tabix-js/commit/21f7f30bcac648302c44895b9a9f10d7386e3cb7))

### Documentation

- Time the container-span scan on an idle host ([5cbacfd](https://github.com/GMOD/tabix-js/commit/5cbacfd1b54ed1b6cf6bdd5d3be8ea491bb10002))

### Performance Improvements

- Compare before building cache keys in the containment scan ([da6ee6a](https://github.com/GMOD/tabix-js/commit/da6ee6a5266c026ad9b32b4028165c2c6ef34ad3))

### Refactoring

- Clamp only the first chunk to the 128kb floor ([a9c2b14](https://github.com/GMOD/tabix-js/commit/a9c2b1417db87c92c73ef0075619733baca38436))
- Take a TBI bin's chunk starts in one minVirtualOffset call ([a7ca5c9](https://github.com/GMOD/tabix-js/commit/a7ca5c9570162480913362a33d7e5b20c7be71b6))

## [3.13.0](https://github.com/GMOD/tabix-js/compare/v3.12.0...v3.13.0) (2026-10-28)

### Documentation

- Describe reading a chunk from a cached chunk that contains it ([7cc1176](https://github.com/GMOD/tabix-js/commit/7cc117689540e75856ffaad44e71738b0f07e406))
- Measure the clamp's pans with containment reuse ([9df4c0f](https://github.com/GMOD/tabix-js/commit/9df4c0ff62787f3a464cb806077a79b69d26a871))

### Performance Improvements

- Read a chunk from a cached chunk that contains it ([ce243a5](https://github.com/GMOD/tabix-js/commit/ce243a512c95b15fa424596047b4b335b0b7fef3))
- Start a query's first chunk at the floor of its 128kb window ([c42c118](https://github.com/GMOD/tabix-js/commit/c42c118916f125278c6c204702f08b06642c33aa))

## [3.12.0](https://github.com/GMOD/tabix-js/compare/v3.11.0...v3.12.0) (2026-10-17)

### Other Changes

- Bump deps ([c2a19d2](https://github.com/GMOD/tabix-js/commit/c2a19d2415eb9d20dfe8165d1593493c834e1320))
- Count the sweep's timer, not LocalFile's idle-close timer, in the clear test ([033c988](https://github.com/GMOD/tabix-js/commit/033c988ec8a42d563121ec29030de18f279c7b4e))
- Skip the header read for a file whose first data line opens it ([a22eefb](https://github.com/GMOD/tabix-js/commit/a22eefb1daf572ff07feb7dc04ede6e2eb110a9b))
- Take a TBI's first data line from its bin chunks, so old indexes keep their header ([778e120](https://github.com/GMOD/tabix-js/commit/778e120bb7fc6fa7bd5dcaa710df12c485770d37))

## [3.11.0](https://github.com/GMOD/tabix-js/compare/v3.10.2...v3.11.0) (2026-10-15)

### Other Changes

- Reword ([9749984](https://github.com/GMOD/tabix-js/commit/9749984088573993ba4626e803f68a8e6d69cf23))
- Rewrite AI-writing tropes in README, docs and agent-docs ([a665abe](https://github.com/GMOD/tabix-js/commit/a665abeacc2f32eb17d55e7e8a99f2be60b2969c))
- Fold short verdict sentences into their neighbours ([6d59168](https://github.com/GMOD/tabix-js/commit/6d59168faba486a57a4ac6cc85b35dc25c1ed22f))
- Restore wording the tropes rewrite changed without a trope ([357a060](https://github.com/GMOD/tabix-js/commit/357a06001614f23fbe7b3eacbaef908da709c1c2))
- Trim wordiness in README and docs ([fc87fb4](https://github.com/GMOD/tabix-js/commit/fc87fb4e97ec45ebbd2f47cae6f8e6ff7d9bbc2f))
- Skip inflating a chunk every waiter has abandoned ([78964d5](https://github.com/GMOD/tabix-js/commit/78964d54c3b23eb67e37a4959ed7b2b6c4169ff7))
- Scan pooled chunks in segments instead of joining them ([6cad6a4](https://github.com/GMOD/tabix-js/commit/6cad6a4f65efac94efd83cd7913ad6e652a85855))

## [3.10.2](https://github.com/GMOD/tabix-js/compare/v3.10.1...v3.10.2) (2026-10-11)

### Bug Fixes

- Reject a CSI index that has no tabix header ([a0c2495](https://github.com/GMOD/tabix-js/commit/a0c24958ccab23b3a4ffbabb1e87c105285ecabf))

### Documentation

- Plainer README wording ([7b1f913](https://github.com/GMOD/tabix-js/commit/7b1f913d22d16f172e2cb0e95a7dd338d91cdeb3))
- Break up README walls of text ([811614d](https://github.com/GMOD/tabix-js/commit/811614dbc33f2d013a935ad8a2de15c3830598ed))

### Tests

- Fail when docs/api.md misses a public member or export ([59a85b2](https://github.com/GMOD/tabix-js/commit/59a85b2ad89a9d0e98c5b2417bf9b338217885a4))

## [3.10.1](https://github.com/GMOD/tabix-js/compare/v3.10.0...v3.10.1) (2026-10-09)

### Chores

- Bump @gmod/shared-read-cache to 2.0.0 ([d1a36dd](https://github.com/GMOD/tabix-js/commit/d1a36dd7d07b9ec94ffc80d19a78a1250ac81d0e))

## [3.10.0](https://github.com/GMOD/tabix-js/compare/v3.9.1...v3.10.0) (2026-10-08)

### Other Changes

- Reorganize agent-docs: ADRs folder, one todo file per item, CLAUDE.md ([7f47557](https://github.com/GMOD/tabix-js/commit/7f47557319dbfd29cb009267dda47ac70c28ed1e))
- Point the README at architecture-decision-records ([86457cb](https://github.com/GMOD/tabix-js/commit/86457cbdca45ed5a2e98879d690870883b03e5e3))
- Format the docs the agent-docs reorganization left unwrapped ([2d733c0](https://github.com/GMOD/tabix-js/commit/2d733c09e68a0a57fce42cb8ef28f686e7d30a91))
- A VCF record spans its SVLEN, and an END at or before POS is ignored ([c28e4a0](https://github.com/GMOD/tabix-js/commit/c28e4a04d592c55efb3736af7a718dae9e801dca))

## [3.9.1](https://github.com/GMOD/tabix-js/compare/v3.9.0...v3.9.1) (2026-10-01)

## [3.9.0](https://github.com/GMOD/tabix-js/compare/v3.8.3...v3.9.0) (2026-09-27)

### Documentation

- ADR 0007, the per-line scan has no cheaper primitive ([8ac0cc8](https://github.com/GMOD/tabix-js/commit/8ac0cc8e4d876e374634d93f5b086d67a7b23c90))

### Features

- Read GAF tabix indexes (htslib preset 3) ([c0556b9](https://github.com/GMOD/tabix-js/commit/c0556b906d7d8c228f9f7ac57e8fc1aa4a2e5564))

## [3.8.3](https://github.com/GMOD/tabix-js/compare/v3.8.2...v3.8.3) (2026-09-22)

### Bug Fixes

- Compute CSI maxBinNumber with 8 ** rather than 1 << ([9d64e9f](https://github.com/GMOD/tabix-js/commit/9d64e9f58d46a07b69abdc45fa8c8cded3d1f685))

### Documentation

- Say what the read pattern actually is before recommending the range cache ([b7761be](https://github.com/GMOD/tabix-js/commit/b7761be11332a0021ae6883abbf313f5ec6ad992))
- Fix anti-AI-writing tropes in prose ([7e42faf](https://github.com/GMOD/tabix-js/commit/7e42fafaae8aa28cc2d792897cbf6c226aa0794d))
- Fix agency and figures of speech ([32d0b22](https://github.com/GMOD/tabix-js/commit/32d0b22b17c23a159de06297cc511ab9a94a546a))

### Other Changes

- Point the dataflow SYNC note at gbz-base-js ([8ef67ca](https://github.com/GMOD/tabix-js/commit/8ef67ca4207d1c68f3921878ded8c152cbf2acc9))

### Performance Improvements

- Drop chunks that start past htslib's max_off ([021e27c](https://github.com/GMOD/tabix-js/commit/021e27c49f45135a45d211bddaae26e88b635ae7))

### Tests

- Assert the read pattern the README describes ([1f51acf](https://github.com/GMOD/tabix-js/commit/1f51acf5be6ca836b3c577cae8a6fffc93e7c22e))

## [3.8.2](https://github.com/GMOD/tabix-js/compare/v3.8.1...v3.8.2) (2026-08-21)

### Bug Fixes

- Take the shared-read-cache release that fixes abort, eviction and weighing ([ba0f198](https://github.com/GMOD/tabix-js/commit/ba0f19854f4edc3e267102e3a4a92baacdd9921f))

### Chores

- Keep agent worktrees out of the toolchain's way ([cd2ffab](https://github.com/GMOD/tabix-js/commit/cd2ffab0a4aa749d1797153db5d47a28b156fddf))
- Build each ref in a worktree, with pnpm ([19e3961](https://github.com/GMOD/tabix-js/commit/19e39616e271899b4406fd585741c5661930b01a))
- Install each ref with --frozen-lockfile ([068572c](https://github.com/GMOD/tabix-js/commit/068572c878940ad9b16b1911edd3cadce0dfab27))

### Documentation

- The bam chunk forecast is safe here now, and still does not pay ([ee8caff](https://github.com/GMOD/tabix-js/commit/ee8caff271a4c6062f77f0d48047f7b55e7abb7a))
- A data-flow diagram, and what the query path is optimized for ([8600a0e](https://github.com/GMOD/tabix-js/commit/8600a0ef9d374d110f3e01290844f72caaa8e840))
- Match the inflate figure to the benchmark that now prints it ([e7afb09](https://github.com/GMOD/tabix-js/commit/e7afb09aa08482534a42a422765ba6128da6cb95))
- Trim the README, moving the API and dataflow into docs/ ([73a72c7](https://github.com/GMOD/tabix-js/commit/73a72c7bc5c29a6b413c87bc0ff7611da1a884a5))
- Simplify the diagram, label the legend, split out OPTIMIZATIONS.md ([28a5de0](https://github.com/GMOD/tabix-js/commit/28a5de03bf4fef40df2ef513288951e08ca4db6f))
- Drop the duplicated Contributing section, fix a moved anchor ([1de6a9f](https://github.com/GMOD/tabix-js/commit/1de6a9f418f2975b5777ee3958449f447ee46dad))
- OPTIMIZATIONS.md -> docs/optimizations.md ([d590338](https://github.com/GMOD/tabix-js/commit/d59033875c99186a6d6281db13e772d1d899b491))
- Say what the wasm actually does instead of 'only ever inflate' ([d0817b7](https://github.com/GMOD/tabix-js/commit/d0817b713bbd3cb507386984581ea3587b680ff4))
- Let the wasm paragraph read as prose ([80d093f](https://github.com/GMOD/tabix-js/commit/80d093f5def2deebb34f42e55f6bbb04b18af37f))
- Keep the dataflow diagram in docs/, not the README ([5bae6bf](https://github.com/GMOD/tabix-js/commit/5bae6bf48528329b9ad09a4c0f66b90971266617))
- README title, citation and section order match the sibling repos ([894715f](https://github.com/GMOD/tabix-js/commit/894715fc31000ac953bf2b68b02e9304cd666e6d))
- Say what the byte estimate is worth, and what the consumer has to do ([8eb7d65](https://github.com/GMOD/tabix-js/commit/8eb7d658cc46f404d78a021584aa8655739ada2b))
- Name transferables where the pool is described, and tighten ([bbef9af](https://github.com/GMOD/tabix-js/commit/bbef9afa1927d2f61b939b092ab23dfb3e8fedb0))
- Trim wordiness across the docs/ folder ([280e516](https://github.com/GMOD/tabix-js/commit/280e5161813f81dc43b0539aeff3041765244087))
- Fix stale paths in the dataflow.dot header ([487b848](https://github.com/GMOD/tabix-js/commit/487b8485a58d4a342530a255fe585b50d34b14e3))
- Give the worker pool its own legend color, and describe it ([7a74839](https://github.com/GMOD/tabix-js/commit/7a7483996901915def94da890dc229d6056d8783))
- Put the prose in the active voice ([5d44829](https://github.com/GMOD/tabix-js/commit/5d448293761ecd652781006a2cd3e0bd639c90cf))
- Correct the release command in CONTRIBUTING, and its voice ([c18fc5e](https://github.com/GMOD/tabix-js/commit/c18fc5ead2c89b47858a0e19a0bf64f323fb51fe))
- Describe the release gate CONTRIBUTING actually runs ([4a2940e](https://github.com/GMOD/tabix-js/commit/4a2940e810c87922a502135aa83cef9c92d85828))
- Record why getLines keeps handing over strings (ADR 0006) ([091fdb5](https://github.com/GMOD/tabix-js/commit/091fdb52135c893a9876aaa053ec31c27ab17d1b))
- Point CLAUDE.md's ADR note at the getLines callback contract ([692151d](https://github.com/GMOD/tabix-js/commit/692151d298153b8789115c3ffbaafd546ab5aa38))
- Document the knobs a consumer turns, in @gmod/bam's shape ([af8d557](https://github.com/GMOD/tabix-js/commit/af8d557e1801e543727e1e3f6d2c69796cbab299))
- The worker pool is worth ~1.4x here, not ~1.0x ([7f9c82c](https://github.com/GMOD/tabix-js/commit/7f9c82c0f4e0974ba92f406fd1d1a6d77a94a2df))
- Start a backlog, with what each item needs measured first ([2b05b5d](https://github.com/GMOD/tabix-js/commit/2b05b5d7c96a123a0ddad149b8d995558c17b58d))
- A shared budget only pools members that weigh the same unit ([e04823b](https://github.com/GMOD/tabix-js/commit/e04823bd70e58c3dc9bd6a95ee26cace2383d0e5))
- Record the caching-doc survey, which came back empty ([28e936c](https://github.com/GMOD/tabix-js/commit/28e936cd07a499593d0cd1401b1da1e2a32f333a))
- Name hic in the dataflow diagram's SYNC header ([05231c8](https://github.com/GMOD/tabix-js/commit/05231c80f2e9e1bbecb00ab31153059daa9871e3))
- Bbi has already reasoned about its missing block cache, and the blocker lifted ([1fa56de](https://github.com/GMOD/tabix-js/commit/1fa56de9685e381fd9a0640b2461329eecba9371))
- Suggest @gmod/range-cache-filehandle for remote files ([ad53040](https://github.com/GMOD/tabix-js/commit/ad530402b0ae14c8c72db9cf326afa697764f76d))

### Other Changes

- Restructure doc ([e8013c1](https://github.com/GMOD/tabix-js/commit/e8013c1d85c2d04a37ff2c539096ca9ed2f2b84a))
- Move graphviz dataflow diagram into docs/img/ ([4589451](https://github.com/GMOD/tabix-js/commit/4589451f52658905e7b06900472b9c42b04e4245))
- Backfill CHANGELOG.md gaps found across v1.1.6 through v3.5.1 ([e7b41b9](https://github.com/GMOD/tabix-js/commit/e7b41b935a661298ceb837f458953b0c22b8ffc4))

## [3.8.1](https://github.com/GMOD/tabix-js/compare/v3.8.0...v3.8.1) (2026-08-12)

### Chores

- Create a GitHub release for each published tag ([e6d9f1d](https://github.com/GMOD/tabix-js/commit/e6d9f1d97f6ff50e5bfdb7ce1fc0452fcd047d64))
- Enforce type strippability in tsconfig ([2e68e6c](https://github.com/GMOD/tabix-js/commit/2e68e6c34a96b6b33c83aed29f9a205ba8bc999c))

### Other Changes

- @gmod/bgzf-filehandle 6.6.0, and correct a stale note about jbrowse ([accaba2](https://github.com/GMOD/tabix-js/commit/accaba2062ad2bf50fd8640c6fe6486df891400e))

## [3.8.0](https://github.com/GMOD/tabix-js/compare/v3.7.3...v3.8.0) (2026-08-11)

### Chores

- Render only the commit subject, and link the commit ([be16b37](https://github.com/GMOD/tabix-js/commit/be16b37aa4b5304a555365a638f78cfc4a900f52))

### Features

- Inflate chunks on an optional bgzf worker pool ([b890642](https://github.com/GMOD/tabix-js/commit/b89064251d11f1205cc3bcb76581c0eb15dc3d22))

## [3.7.3](https://github.com/GMOD/tabix-js/compare/v3.7.2...v3.7.3) (2026-08-10)

## [3.7.2](https://github.com/GMOD/tabix-js/compare/v3.7.1...v3.7.2) (2026-08-10)

### Chores

- Gate preversion on format:check, as CI does
- Gate preversion on typecheck too, as CI does
- Converge package.json on the shape its siblings use

### Other Changes

- Revert "chore: converge package.json" — the CHANGELOG prettier step ([62f338c](https://github.com/GMOD/tabix-js/commit/62f338c32165f8ae58d4439703e68670d3b73971))

## [3.7.1](https://github.com/GMOD/tabix-js/compare/v3.7.0...v3.7.1) (2026-08-10)

### Chores

- Prettier the docs added in 844872d

## [3.7.0](https://github.com/GMOD/tabix-js/compare/v3.6.1...v3.7.0) (2026-08-10)

### Documentation

- Record the two rejected refactors and the htslib differential harness

### Features

- ChunkCacheBudget, so several files can share one ceiling

## [3.6.1](https://github.com/GMOD/tabix-js/compare/v3.6.0...v3.6.1) (2026-08-09)

### Bug Fixes

- Bump @gmod/shared-read-cache to 1.4.4

### Documentation

- ADR 0002 — size the chunk cache above one query

### Refactoring

- The header and index parses are shared reads, not memos

## [3.6.0](https://github.com/GMOD/tabix-js/compare/v3.5.7...v3.6.0) (2026-08-06)

### Bug Fixes

- A bystander no longer inherits the header parse owner's abort

### Chores

- Type-check the tests and enforce prettier, as @gmod/bam does
- Let npm publish stop auto-correcting repository.url
- Bump pnpm/action-setup to v6.0.10
- Run the test suite as `pnpm test --run`

### Performance Improvements

- Size the chunk cache above one query, and reclaim it when idle

### Refactoring

- Align the shared-read abort plumbing with @gmod/bam
- **BREAKING** Drop @gmod/abortable-promise-cache for a local ChunkCache
- Use @gmod/shared-read-cache for the chunk cache

## [3.5.7](https://github.com/GMOD/tabix-js/compare/v3.5.6...v3.5.7) (2026-08-05)

### Tests

- Use a fixture that is actually tracked in git

## [3.5.6](https://github.com/GMOD/tabix-js/compare/v3.5.5...v3.5.6) (2026-08-05)

### Bug Fixes

- A bystander no longer inherits the index parse owner's abort

### Chores

- Drop eslint-plugin-unicorn

### Tests

- Make GatedIndexFile actually satisfy GenericFilehandle

## [3.5.5](https://github.com/GMOD/tabix-js/compare/v3.5.4...v3.5.5) (2026-08-04)

### Bug Fixes

- Stop returning lines twice when a query's chunks overlap

### Tests

- Cover getHeaderLines for a file that keeps no header either way

## [3.5.4](https://github.com/GMOD/tabix-js/compare/v3.5.3...v3.5.4) (2026-08-04)

### Chores

- Depend on @gmod/bgzf-filehandle 6.3.2

### Features

- GetHeaderLines, and one read of the header instead of two

## [3.5.3](https://github.com/GMOD/tabix-js/compare/v3.5.2...v3.5.3) (2026-08-04)

### Chores

- Replace standard-changelog with git-cliff for changelog generation

### Documentation

- Correct stale README facts and drop the README generator
- Backfill blank CHANGELOG.md entries from git history
- Mark breaking changes in the generated changelog

### Features

- GetSkippedLines, for a header the index counted rather than commented

### Tests

- Pin getHeader to `tabix -H` semantics for a `skip`-counted header

## [3.5.2](https://github.com/GMOD/tabix-js/compare/v3.5.1...v3.5.2) (2026-07-31)

### Bug Fixes

* default the chunk cache to 100MB, and correct why entries get large ([4936495](https://github.com/GMOD/tabix-js/commit/4936495ac588687e1665b0be55661b63c79daa10))

### Performance Improvements

* bound the chunk cache by decompressed bytes, not entry count ([25783a1](https://github.com/GMOD/tabix-js/commit/25783a16b6977c72aa15d18550d07176dfb29de1))
* find firstDataLine without allocating a VirtualOffset per index entry ([e5173e4](https://github.com/GMOD/tabix-js/commit/e5173e4fbc6bcb9562dfbfcc1e13a423a2530c69))

## [3.5.1](https://github.com/GMOD/tabix-js/compare/v3.5.0...v3.5.1) (2026-07-31)

### Bug Fixes

* satisfy eslint-plugin-unicorn 72 ([fd12751](https://github.com/GMOD/tabix-js/commit/fd127514cb685238f8b2de4640a4103ad37c0cee)), closes [#private](https://github.com/GMOD/tabix-js/issues/private)

### Chores

* share one eslint-plugin-unicorn opt-out list across the repos ([9400217](https://github.com/GMOD/tabix-js/commit/9400217525ca2c29c4adfec20825d56598e9ca87))

### Performance Improvements

* read a query's chunks ahead, as far as the scan earns ([8340c33](https://github.com/GMOD/tabix-js/commit/8340c33a95929402fc49c87a12ea34f714ec21a0))

# [3.5.0](https://github.com/GMOD/tabix-js/compare/v3.4.3...v3.5.0) (2026-07-25)

### Features

- prune CSI chunks using per-bin loffset
  ([2377ef8](https://github.com/GMOD/tabix-js/commit/2377ef8059d7736f9f7489579129a56cad557b66))

## [3.4.3](https://github.com/GMOD/tabix-js/compare/v3.4.2...v3.4.3) (2026-07-25)

### Bug Fixes

- match htslib query semantics for TBI indexes
  ([c8c8e4c](https://github.com/GMOD/tabix-js/commit/c8c8e4cf261253304ce25f071f6da512c28f043d))

### Chores

- mark package as side-effect free, enabling bundler tree-shaking
  ([e49f17c](https://github.com/GMOD/tabix-js/commit/e49f17c0049702632c1a78c8436cf38acf441cb0))

### Refactoring

- correct DataView byte offsets and drop dead code
  ([b2c380d](https://github.com/GMOD/tabix-js/commit/b2c380d42fdf9e86d4202c4556f86921144ec3e1))

## [3.4.2](https://github.com/GMOD/tabix-js/compare/v3.4.1...v3.4.2) (2026-06-25)

### Features

- tighten index byte-size estimate by clamping chunk ends to next block boundary
  ([ea67e96](https://github.com/GMOD/tabix-js/commit/ea67e96607877ecacd3aab2a06c78b581fb8e972))

## [3.4.1](https://github.com/GMOD/tabix-js/compare/v3.4.0...v3.4.1) (2026-06-19)

### Features

- report .tbi/.csi index download progress via onProgress
  ([23de497](https://github.com/GMOD/tabix-js/commit/23de497ee9fb2936154100f1667e940d6cbba095))

# [3.4.0](https://github.com/GMOD/tabix-js/compare/v3.3.9...v3.4.0) (2026-06-18)

### Documentation

- add typedoc for auto-generated API reference in README
  ([3272468](https://github.com/GMOD/tabix-js/commit/3272468d9bb8c8679f4a0e72319163d3fce48a9a))
- rewrite README with hand-crafted API reference
  ([9637af0](https://github.com/GMOD/tabix-js/commit/9637af0e101cd22ad340d8e96cf6d2f6c3466f4e))

### Features

- report download progress from getLines via onProgress
  ([3e166b8](https://github.com/GMOD/tabix-js/commit/3e166b83955bd3e7cad9883508a498d2c68ad4c6))

## [3.3.9](https://github.com/GMOD/tabix-js/compare/v3.3.8...v3.3.9) (2026-06-02)

### Bug Fixes

- remove dead unzipChunkSlice cache arg breaking the build
  ([#155](https://github.com/GMOD/tabix-js/issues/155))
  ([f283ef3](https://github.com/GMOD/tabix-js/commit/f283ef39d8ea20162091228d8d6abb788505fab7))
- remove stale workflow query link from CI badge
  ([5001530](https://github.com/GMOD/tabix-js/commit/50015305ccfea8953ea95acab910a15806ba7a16))
- update CI badge to reference publish.yml workflow
  ([b58bfa2](https://github.com/GMOD/tabix-js/commit/b58bfa2a234103f34cb4895e64481cbf93e8bf36))

## [3.3.8](https://github.com/GMOD/tabix-js/compare/v3.3.7...v3.3.8) (2026-05-19)

- ci: rename the merged workflow back to `publish.yml` — npm's OIDC
  trusted-publishing config pins to that exact file path

## [3.3.7](https://github.com/GMOD/tabix-js/compare/v3.3.6...v3.3.7) (2026-05-19)

- ci: fold the publish workflow into `push.yml`, gated on the test job
  succeeding first

## [3.3.6](https://github.com/GMOD/tabix-js/compare/v3.3.5...v3.3.6) (2026-05-18)

### Reverts

- expand Chunk constructor back to explicit field declarations
  ([2b60715](https://github.com/GMOD/tabix-js/commit/2b6071562bb2fd54aea798ea29cd22439f038468))

## [3.3.5](https://github.com/GMOD/tabix-js/compare/v3.3.4...v3.3.5) (2026-05-18)

### Bug Fixes

- use Array.from({length}) to satisfy unicorn/no-new-array lint rule
  ([9f6294e](https://github.com/GMOD/tabix-js/commit/9f6294e04ad9425b852fde6d672a425bd8859628))

### Documentation

- update README: pnpm version and main-branch codecov badge
  ([5387fed](https://github.com/GMOD/tabix-js/commit/5387fed065f8f5e8580710a1aa14d7d1e00c0250))
- drop docstring entries for unimplemented constructor options
  ([85c5fad](https://github.com/GMOD/tabix-js/commit/85c5fad3a67fc82f7b94aa336a490eab9ac097ce))

### Performance Improvements

- avoid per-query Chunk clones and tighten getLines hot loop
  ([2e4488b](https://github.com/GMOD/tabix-js/commit/2e4488bffaf51de85804260b45bede8ab81e1369))
- reduce allocations and move TextDecoder/TextEncoder to function scope
  ([3abb846](https://github.com/GMOD/tabix-js/commit/3abb846a9f0c5b6c5cbf4a73a13f9e84bf780922))

### Refactoring

- extract shared tabix header parser and minor cleanups
  ([a4c02e5](https://github.com/GMOD/tabix-js/commit/a4c02e59aaab0c0ebcda7f821d9d3c61056979f8))
- convert IndexFile helpers to free functions in util.ts
  ([d579953](https://github.com/GMOD/tabix-js/commit/d5799537277ee19256c8b6f3c8b78c38d95bf4a0))
- lazy per-refId index parsing aligned with bam-js CSI implementation
  ([9a0e895](https://github.com/GMOD/tabix-js/commit/9a0e8952cb6f144914e49da4fbcd89b4482f2034))
- extract parseAuxData free function, simplify parseNameBytes
  ([27a6eac](https://github.com/GMOD/tabix-js/commit/27a6eacb39d18a465cebdc8fb72ee36ce76d3536))

### Reverts

- inline tabix header parsing back into tbi.ts and csi.ts
  ([e7cdfd8](https://github.com/GMOD/tabix-js/commit/e7cdfd83f0d40ffc35447cfee4c8a2be130eff39))

## [3.3.4](https://github.com/GMOD/tabix-js/compare/v3.3.3...v3.3.4) (2026-05-08)

### Features

- expose bytesForRegions for byte-budget estimates
  ([c9ae5d4](https://github.com/GMOD/tabix-js/commit/c9ae5d4ca5121274a68c3d9c6bfd2f999b3b386f))

## [3.3.3](https://github.com/GMOD/tabix-js/compare/v3.3.2...v3.3.3) (2026-04-27)

### Bug Fixes

- add non-null assertions for noUncheckedIndexedAccess compliance
  ([645a56c](https://github.com/GMOD/tabix-js/commit/645a56c1b911704c6d0cb2f7b6f6bca651f278f9))

### Chores

- enable `noUncheckedIndexedAccess` in tsconfig for stricter array/object
  access ([973a07d](https://github.com/GMOD/tabix-js/commit/973a07d5a7097add09259e7c7527c778ce38ffa3))
- replace eslint-plugin-import with eslint-plugin-import-x
  ([3a87572](https://github.com/GMOD/tabix-js/commit/3a875726d6befa6bee2bc2aa44ac645b263eb622))
- standardize package.json, tsconfig, and the build pipeline
  ([8d970b5](https://github.com/GMOD/tabix-js/commit/8d970b5a3c61e5d0d596dd9638618a2c1d583b44))

## [3.3.2](https://github.com/GMOD/tabix-js/compare/v3.3.1...v3.3.2) (2026-04-27)

- Multiple README clarity and doc-error fixes; correct the `lineCount`
  docs (count is exact, not approximate); add JSDoc so auto-generated API
  docs pick it up
- Simplify package.json's `exports` map (drop redundant nested
  import/require conditions), and switch build/version scripts from yarn
  to pnpm
- Routine dependency bumps

## [3.3.1](https://github.com/GMOD/tabix-js/compare/v3.3.0...v3.3.1) (2026-03-28)

- Export the `VirtualOffset` type from the package entrypoint
- Fix the npm trusted-publishing workflow (remove a now-invalid token
  override and provenance flag)
- README cleanups

# [3.3.0](https://github.com/GMOD/tabix-js/compare/v3.2.2...v3.3.0) (2026-03-28)

- perf: scan for tabs with `Uint8Array.indexOf`, and parse VCF
  `SVTYPE=TRA`/`END=` INFO fields in a single pass instead of two
- refactor: simplify `tabixIndexedFile.ts` by extracting standalone helper
  functions and inlining the line-check loop
- chore: switch from yarn to pnpm; upgrade TypeScript to v6 with
  `nodenext` module resolution; tighten the ESLint config (no `any`,
  consistent type imports, etc.)
- ci: add an npm publish workflow using OIDC trusted publishing
- docs: add CONTRIBUTING.md

## [3.2.2](https://github.com/GMOD/tabix-js/compare/v3.2.1...v3.2.2) (2025-12-24)

- Rework `checkLine` to take precomputed column/format constants instead of
  the metadata object, hoisting per-call work out of the `getLines` hot
  loop, and extend the `getLines` callback with parsed start/end
  coordinates
- Reorganize benchmarks into `benchmarks/`, adding a dedicated `checkLine`
  benchmark suite

## [3.2.1](https://github.com/GMOD/tabix-js/compare/v3.2.0...v3.2.1) (2025-12-17)

- Bump `quick-lru` to a current major version

# [3.2.0](https://github.com/GMOD/tabix-js/compare/v3.1.2...v3.2.0) (2025-12-11)

- Migrate to the WASM-based `@gmod/bgzf-filehandle` for bgzf decompression
  (#153)

## [3.1.2](https://github.com/GMOD/tabix-js/compare/v3.1.1...v3.1.2) (2025-11-24)

- Routine dependency bumps (`@gmod/bgzf-filehandle`); switch to yarn

## [3.1.1](https://github.com/GMOD/tabix-js/compare/v3.1.0...v3.1.1) (2025-11-19)

- Eliminate a regex-based ASCII check from the `getLines` hot path (#152);
  add a CPU profiling script for benchmarking

# [3.1.0](https://github.com/GMOD/tabix-js/compare/v3.0.5...v3.1.0) (2025-10-01)

- Add an in-memory LRU cache for decompressed bgzf blocks, avoiding
  redundant unzips on repeated reads

## [3.0.5](https://github.com/GMOD/tabix-js/compare/v3.0.4...v3.0.5) (2025-05-26)

- Bump `@gmod/bgzf-filehandle`

## [3.0.4](https://github.com/GMOD/tabix-js/compare/v3.0.3...v3.0.4) (2025-05-13)

- Restore a webpack config for browser bundle builds

## [3.0.3](https://github.com/GMOD/tabix-js/compare/v3.0.2...v3.0.3) (2025-05-13)

- Add a `postbuild` script

## [3.0.2](https://github.com/GMOD/tabix-js/compare/v3.0.1...v3.0.2) (2025-04-30)

- Bump `@gmod/abortable-promise-cache` and `@gmod/bgzf-filehandle` to their
  ESM-only major versions

## [3.0.1](https://github.com/GMOD/tabix-js/compare/v3.0.0...v3.0.1) (2025-04-30)

- Bump `generic-filehandle2`

# [3.0.0](https://github.com/GMOD/tabix-js/compare/v2.0.5...v3.0.0) (2025-04-30)

- Switch to a pure-ESM package build (#151) — breaking change, hence the
  major version bump

## [2.0.5](https://github.com/GMOD/tabix-js/compare/v2.0.4...v2.0.5) (2025-03-18)

- Update README for the `generic-filehandle2` migration; tighten the
  `Options` type by dropping its arbitrary-key index signature

## [2.0.4](https://github.com/GMOD/tabix-js/compare/v2.0.3...v2.0.4) (2024-12-18)

- Drop `longfn` too, in favor of a small inline 64-bit unsigned-integer
  parser

## [2.0.3](https://github.com/GMOD/tabix-js/compare/v2.0.2...v2.0.3) (2024-12-18)

- Replace the `long` dependency with the smaller `longfn` package for
  parsing pseudo-bin line counts

## [2.0.2](https://github.com/GMOD/tabix-js/compare/v2.0.0...v2.0.2) (2024-12-12)

- Bump `generic-filehandle2` to its stable release

# [2.0.0](https://github.com/GMOD/tabix-js/compare/v1.6.1...v2.0.0) (2024-12-12)

- Migrate from `generic-filehandle` to `generic-filehandle2` (#150) —
  breaking change, hence the major version bump

## [1.6.1](https://github.com/GMOD/tabix-js/compare/v1.6.0...v1.6.1) (2024-12-07)

- Pin typescript to `~5.6` to fix broken `.d.ts` generation

# [1.6.0](https://github.com/GMOD/tabix-js/compare/v1.5.15...v1.6.0) (2024-11-30)

- Optimize `getLines` for large GWAS-style tabix files (#148)

## [1.5.15](https://github.com/GMOD/tabix-js/compare/v1.5.14...v1.5.15) (2024-08-30)

- Add a single-file minified browser bundle via webpack, with new usage
  examples

## [1.5.14](https://github.com/GMOD/tabix-js/compare/v1.5.13...v1.5.14) (2024-07-23)

### Chores

- Change `abortable-promise-cache` to `@gmod/abortable-promise-cache`
  ([fa6151b](https://github.com/GMOD/tabix-js/commit/fa6151b1a3f98e35f1eab575f99f6292d489d793))

### Reverts

- Revert "Bump to eslint 9"
  ([9bd49b1](https://github.com/GMOD/tabix-js/commit/9bd49b1132f632b0e7847d9b95cf3cb08c424360))

## [1.5.13](https://github.com/GMOD/tabix-js/compare/v1.5.12...v1.5.13) (2024-01-09)

- Another fix for abort signal in getLines

## [1.5.12](https://github.com/GMOD/tabix-js/compare/v1.5.11...v1.5.12) (2024-01-09)

- Add missing abort signal to the @gmod/abortable-promise-cache fetch for tabix
  chunks (#143)

## [1.5.11](https://github.com/GMOD/tabix-js/compare/v1.5.10...v1.5.11) (2023-07-10)

### Features

- explicit buffer import ([#140](https://github.com/GMOD/tabix-js/issues/140))
  ([fb80ac8](https://github.com/GMOD/tabix-js/commit/fb80ac813a0d40255556de3ab28dae1940f59c1d))

* Add explicit buffer import

## [1.5.10](https://github.com/GMOD/tabix-js/compare/v1.5.9...v1.5.10) (2023-03-30)

- Remove stray console.log

## [1.5.9](https://github.com/GMOD/tabix-js/compare/v1.5.8...v1.5.9) (2023-03-27)

- Revert the Buffer::slice -> Buffer::subarray change due to use with polyfills

## [1.5.8](https://github.com/GMOD/tabix-js/compare/v1.5.7...v1.5.8) (2023-03-24)

- Make yieldTime optional

## [1.5.7](https://github.com/GMOD/tabix-js/compare/v1.5.6...v1.5.7) (2023-03-24)

- Add yieldTime parameter
- Improve typescripting

## [1.5.6](https://github.com/GMOD/tabix-js/compare/v1.5.5...v1.5.6) (2023-02-28)

- Add fix for fileOffset being stable in presence of Unicode characters (#137)

## [1.5.5](https://github.com/GMOD/tabix-js/compare/v1.5.4...v1.5.5) (2022-12-17)

- Use es2015 for nodejs build

## [1.5.4](https://github.com/GMOD/tabix-js/compare/v1.5.3...v1.5.4) (2022-07-18)

- Bump generic-filehandle 2->3

## [1.5.3](https://github.com/GMOD/tabix-js/compare/v1.5.2...v1.5.3) (2022-04-25)

- Fix esm module build to use ESM instead of CJS

<a name="1.5.2"></a>

## [1.5.2](https://github.com/GMOD/tabix-js/compare/v1.5.1...v1.5.2) (2021-12-15)

- Change typescript signature of lineCallback from Promise<void> to void

<a name="1.5.1"></a>

## [1.5.1](https://github.com/GMOD/tabix-js/compare/v1.5.0...v1.5.1) (2021-12-15)

- Add esm module with less babelification for smaller bundle size

<a name="1.5.0"></a>

# [1.5.0](https://github.com/GMOD/tabix-js/compare/v1.4.6...v1.5.0) (2020-12-11)

- Use TextDecoder for chunk decoding for small speedup
- Use canMergeChunks logic to avoid too large of chunks being used
- Use time based yield instead of number-of-line based yield

<a name="1.4.6"></a>

## [1.4.6](https://github.com/GMOD/tabix-js/compare/v1.4.5...v1.4.6) (2020-04-30)

- Fix regression with browser only version of tabix-js not being able to parse
  results in 1.4.5

<a name="1.4.5"></a>

## [1.4.5](https://github.com/GMOD/tabix-js/compare/v1.4.4...v1.4.5) (2020-04-28)

- Remove the filehandle size() call because this is unnecessary and would
  indicate a corrupt index, and because it additionally has a CORS configuration
  overhead

<a name="1.4.4"></a>

## [1.4.4](https://github.com/GMOD/tabix-js/compare/v1.4.3...v1.4.4) (2020-04-06)

- Fix usage of tabix where start column and end column are the same

<a name="1.4.3"></a>

## [1.4.3](https://github.com/GMOD/tabix-js/compare/v1.4.2...v1.4.3) (2020-02-04)

- Fix optional param for constructor for typescript
- Update method of calculating fileOffset based IDs using updated
  @gmod/bgzf-filehandle

<a name="1.4.2"></a>

## [1.4.2](https://github.com/GMOD/tabix-js/compare/v1.4.1...v1.4.2) (2020-02-01)

- Fix usage of renameRefSeqs callback

<a name="1.4.1"></a>

## [1.4.1](https://github.com/GMOD/tabix-js/compare/v1.4.0...v1.4.1) (2020-02-01)

- Remove a runtime dependency on a @types module

<a name="1.4.0"></a>

# [1.4.0](https://github.com/GMOD/tabix-js/compare/v1.3.2...v1.4.0) (2020-02-01)

- Add typescripting of the codebase
- Drop Node 6 support due to changes in our dependencies

<a name="1.3.2"></a>

## [1.3.2](https://github.com/GMOD/tabix-js/compare/v1.3.1...v1.3.2) (2019-11-01)

- Make <TRA> SVs to ignore their usage of the END= INFO field going with the
  since it refers to the other side of a translocation
- Make stable fileOffset based IDs

<a name="1.3.1"></a>

## [1.3.1](https://github.com/GMOD/tabix-js/compare/v1.3.0...v1.3.1) (2019-10-06)

- Small refactor of `filehandle.read()` to make it more robust

<a name="1.3.0"></a>

# [1.3.0](https://github.com/GMOD/tabix-js/compare/v1.2.0...v1.3.0) (2019-08-08)

- Add ability to pass an AbortSignal from an AbortController to `getLines()`
- Re-instate merging of adjacent index chunks within the same bgzip block, significantly improving performance for queries spanning many blocks

<a name="1.2.0"></a>

# [1.2.0](https://github.com/GMOD/tabix-js/compare/v1.1.8...v1.2.0) (2019-07-05)

- Add ability for `getLines` to be open-ended. With no `end`, getlines continues
  until the end of the sequence.

<a name="1.1.8"></a>

## [1.1.8](https://github.com/GMOD/tabix-js/compare/v1.1.7...v1.1.8) (2019-06-06)

- Add a fix for a bgzf unzipping thing that could result in duplicate features
  being returned

## [1.1.7](https://github.com/GMOD/tabix-js/compare/v1.1.6...v1.1.7) (2019-06-04)

- Removed chunk merging from header file parsing which now results in smaller
  bgzf unzip calls being streamed out to clients

## [1.1.6](https://github.com/GMOD/tabix-js/compare/v1.1.5...v1.1.6) (2019-05-31)

- Fix issue with headerless files returning data lines in header
- Use generic-filehandle for localFile
- Fix crash when querying outside of the possible tabix range (avoid calling into a null `minOffset`)

## [1.1.5](https://github.com/GMOD/tabix-js/compare/v1.1.4...v1.1.5) (2019-03-05)

- Fix parsing on a tabix file that should be csi files (e.g. too long of
  chromosomes)

## [1.1.4](https://github.com/GMOD/tabix-js/compare/v1.1.3...v1.1.4) (2019-02-23)

- Upgrade to babel 7

## [1.1.3](https://github.com/GMOD/tabix-js/compare/v1.1.2...v1.1.3) (2018-11-23)

- Change to es6-promisify and quick-lru which can be babelified to IE11
  (util.promisify and lru-cache used Object.defineProperty('length', ...))

## [1.1.2](https://github.com/GMOD/tabix-js/compare/v1.1.1...v1.1.2) (2018-10-26)

- Add VCF info field END= parsing and other file offset improvements
- Treats VCF type differently from generic type tabix files

## [1.1.1](https://github.com/GMOD/tabix-js/compare/v1.1.0...v1.1.1) (2018-10-05)

- Trim output to avoid CRLF in output

## [1.1.0](https://github.com/GMOD/tabix-js/compare/v1.0.2...v1.1.0) (2018-09-24)

- Use custom bgzf block unzipping function
- Fixes to avoid duplicate lines in output

## [1.0.2](https://github.com/GMOD/tabix-js/compare/v1.0.1...v1.0.2) (2018-09-18)

- Implement better lineCount function from tbi/csi pseudobin
- Fix first data line finding with very large header tabix files

## [1.0.1](https://github.com/GMOD/tabix-js/compare/v1.0.0...v1.0.1) (2018-09-15)

- Add renameRefSeqs handling
- Fix some blocksForRange

# 1.0.0 (2018-09-09)

- Initial release
