import { describe, expect, test } from 'vitest'

import TabixIndexedFile from '../src/tabixIndexedFile.ts'

// Four records of chr1, at 0, 500, 1,000,000 and 1,000,500, in a file without
// the empty BGZF block that marks EOF
describe.each(['no_eof_block.bed.gz'])('%s', name => {
  const path = new URL(`data/${name}`, import.meta.url).pathname

  async function query(f: TabixIndexedFile, start: number, end: number) {
    const names: string[] = []
    const offsets: number[] = []
    await f.getLines('chr1', start, end, (line, fileOffset) => {
      names.push(line.split('\t')[3]!)
      offsets.push(fileOffset)
    })
    return { names, offsets }
  }

  test('gives every record an increasing file offset', async () => {
    const { names, offsets } = await query(
      new TabixIndexedFile({ path }),
      0,
      2_000_000,
    )
    expect(names).toEqual(['r0', 'r1', 'r2', 'r3'])
    expect(offsets.every(o => o > 0)).toBe(true)
    expect(offsets).toEqual([...new Set(offsets)].sort((a, b) => a - b))
  })

  test('gives the same records from a cached chunk that contains the query', async () => {
    const cold = await query(
      new TabixIndexedFile({ path }),
      1_000_000,
      1_001_000,
    )
    const f = new TabixIndexedFile({ path })
    await query(f, 0, 2_000_000)
    const warm = await query(f, 1_000_000, 1_001_000)
    expect(cold.names).toEqual(['r2', 'r3'])
    expect(warm).toEqual(cold)
    expect(f.chunkCache.size).toBe(1)
  })
})
