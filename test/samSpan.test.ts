import { expect, test } from 'vitest'

import TabixIndexedFile from '../src/tabixIndexedFile.ts'

const path = new URL('data/spans.sam.gz', import.meta.url).pathname

async function query(start: number, end: number) {
  const out: [string, number, number][] = []
  await new TabixIndexedFile({ path }).getLines(
    'chr1',
    start,
    end,
    (line, _offset, s, e) => {
      out.push([line.split('\t')[0]!, s, e])
    },
  )
  return out
}

// expectations are what `tabix spans.sam.gz chr1:<start + 1>-<end>` prints
test('a SAM record spans the reference its CIGAR consumes', async () => {
  // 50M at 100
  expect(await query(148, 149)).toEqual([['match', 99, 149]])
  expect(await query(149, 150)).toEqual([])
  // 10M1000N10M at 200, and 20S30M5I10D5=5X20S at 300: htslib counts M, D and
  // N, so the bins it files a record under leave = and X out too
  expect(await query(1218, 1219)).toEqual([['spliced', 199, 1219]])
  expect(await query(338, 339)).toEqual([
    ['spliced', 199, 1219],
    ['clipped', 299, 339],
  ])
  expect(await query(339, 344)).toEqual([['spliced', 199, 1219]])
})

test('a SAM record without a CIGAR spans one base', async () => {
  expect(await query(399, 400)).toEqual([
    ['spliced', 199, 1219],
    ['nocigar', 399, 400],
  ])
  expect(await query(400, 401)).toEqual([['spliced', 199, 1219]])
})
