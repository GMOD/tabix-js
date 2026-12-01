# tabix-js

`agent-docs/architecture-decision-records/` holds the decisions where the
obvious change is wrong for a measured reason. Read them before proposing a
parser or cache optimization, and read 0006 before adding anything to the
`getLines` callback contract.

- **Run `pnpm differential` after an index or query change.** It compares
  headers and randomized queries with the htslib `tabix` CLI, and it is not in
  CI. The unit tests assert fixed expectations, so an off-by-one in `reg2bins`
  passes all of them.
- **Bias added regions toward bin boundaries** (multiples of 16384) and 1–2 bp
  windows, where the binning math breaks; the harness draws its regions
  uniformly. `~/src/gmod/bam-js` has a parallel `reg2bins` to cross-check
  against.
- **Rank read-path work (chunk fetch, decompression, per-line scanning) and
  retained memory above `.tbi`/`.csi` parsing**, which is lazy per ref and
  rarely dominates a query.
