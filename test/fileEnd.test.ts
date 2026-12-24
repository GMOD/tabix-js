import { describe, expect, test } from 'vitest'

import TabixIndexedFile from '../src/tabixIndexedFile.ts'
import { dataEndsAt } from '../src/util.ts'
import VirtualOffset from '../src/virtualOffset.ts'

// Both hold four records of chr1, at 0, 500, 1,000,000 and 1,000,500.
// unterminated.bed.gz has no newline after the last, and no_eof_block.bed.gz has
// no empty BGZF block to mark EOF
describe.each(['unterminated.bed.gz', 'no_eof_block.bed.gz'])('%s', name => {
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

test('a tail is a line only where the data ends at maxv', () => {
  // two blocks of 10 bytes, starting at 0 and 100
  const read = {
    segments: [new Uint8Array(20)],
    cpositions: Float64Array.of(0, 100, 200),
    dpositions: Float64Array.of(0, 10, 20),
  }
  const at = (blockPosition: number, dataPosition: number) =>
    dataEndsAt(read, new VirtualOffset(blockPosition, dataPosition))
  expect(at(200, 0)).toBe(true)
  expect(at(100, 5)).toBe(false)
  // the data stopped before the block maxv names, as a cut-off response does
  expect(at(300, 0)).toBe(false)
})
