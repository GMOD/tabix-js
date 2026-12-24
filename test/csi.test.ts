import { LocalFile } from 'generic-filehandle2'
import { expect, test } from 'vitest'

import CSI from '../src/csi.ts'
import TabixIndexedFile from '../src/tabixIndexedFile.ts'
import VirtualOffset from '../src/virtualOffset.ts'

test('loads test.gff3.gz.csi', async () => {
  const ti = new CSI({
    filehandle: new LocalFile(
      new URL('data/test.gff3.gz.csi', import.meta.url).pathname,
    ),
  })
  const indexData = await ti.parse()
  expect(indexData.columnNumbers.start).toEqual(4)
  expect(indexData.columnNumbers.ref).toEqual(1)
  expect(indexData.columnNumbers.end).toEqual(5)
  // console.log( ti );
  let blocks = await ti.blocksForRange('1', 1, 4000)
  expect(blocks.length).toEqual(0)
  blocks = await ti.blocksForRange('1', 0, 2_000_046_092)
  expect(blocks.length).toEqual(1)
  expect(blocks[0]!.minv.blockPosition).toEqual(0)
  expect(blocks[0]!.minv.dataPosition).toEqual(130)
  // console.log( blocks );

  const metadata = await ti.getMetadata()
  expect(metadata).toEqual({
    columnNumbers: { end: 5, ref: 1, start: 4 },
    csi: true,
    csiVersion: 1,
    depth: 6,
    refCount: 2,
    coordinateType: '1-based-closed',
    format: 'generic',
    firstDataLine: new VirtualOffset(0, 130),
    metaChar: '#',
    refIdToName: ['1', 'ctgB'],
    refNameToId: { 1: 0, ctgB: 1 },
    skipLines: 0,
    maxBlockSize: 1 << 16,
    maxBinNumber: 299_593,
    minShift: 14,
    maxRefLength: 4_294_967_296,
  })
})
test('loads test.vcf.gz.csi', async () => {
  const ti = new CSI({
    filehandle: new LocalFile(
      new URL('data/test.vcf.gz.csi', import.meta.url).pathname,
    ),
  })
  const indexData = await ti.parse()
  expect(indexData.columnNumbers.start).toEqual(2)
  expect(indexData.columnNumbers.ref).toEqual(1)
  expect(indexData.columnNumbers.end).toEqual(0)
  // console.log( ti );
  let blocks = await ti.blocksForRange('1', 1, 4000)
  expect(blocks.length).toEqual(0)
  blocks = await ti.blocksForRange('1', 0, 2_000_046_092)
  expect(blocks.length).toEqual(1)
  expect(blocks[0]!.minv.blockPosition).toEqual(0)
  expect(blocks[0]!.minv.dataPosition).toEqual(2560)
  // console.log( blocks );

  expect(await ti.lineCount('1')).toEqual(37)

  const metadata = await ti.getMetadata()
  expect(metadata).toEqual({
    csi: true,
    csiVersion: 1,
    depth: 6,
    refCount: 1,
    columnNumbers: { end: 0, ref: 1, start: 2 },
    coordinateType: '1-based-closed',
    format: 'VCF',
    metaChar: '#',
    firstDataLine: new VirtualOffset(0, 2560),
    refIdToName: ['1'],
    refNameToId: { 1: 0 },
    maxBlockSize: 1 << 16,
    skipLines: 0,
    maxBinNumber: 299_593,
    minShift: 14,
    maxRefLength: 4_294_967_296,
  })
})

// CSI loffset pruning drops chunks that end at or before the earliest record
// overlapping the query. Over-pruning silently loses records, so pin CSI
// results against the TBI index over the same data.
test('loffset pruning agrees with the TBI index', async () => {
  const csi = new TabixIndexedFile({
    path: new URL('data/volvox.test.vcf.gz', import.meta.url).pathname,
    csiPath: new URL('data/volvox.test.vcf.gz.csi', import.meta.url).pathname,
  })
  const tbi = new TabixIndexedFile({
    path: new URL('data/volvox.test.vcf.gz', import.meta.url).pathname,
    tbiPath: new URL('data/volvox.test.vcf.gz.tbi', import.meta.url).pathname,
  })
  const collect = async (f: TabixIndexedFile, start: number, end: number) => {
    const lines: string[] = []
    await f.getLines('contigA', start, end, line => {
      lines.push(line)
    })
    return lines
  }

  let compared = 0
  for (const [start, end] of [
    [0, 50_000],
    [1000, 4000],
    [3000, 3001],
    [16_383, 16_385],
    [20_000, 21_000],
  ] as const) {
    const fromTbi = await collect(tbi, start, end)
    expect(await collect(csi, start, end)).toEqual(fromTbi)
    compared += fromTbi.length
  }
  // guard against the whole comparison passing on empty results
  expect(compared).toBeGreaterThan(0)
})

// 8 ** 9 leaf bins, of which the file uses four. Visiting each one a
// whole-contig query covers took most of a minute
test('an open-ended query on a deep index visits only the bins it has', async () => {
  const path = new URL('data/deep_bins.bed.gz', import.meta.url).pathname
  const f = new TabixIndexedFile({ path, csiPath: `${path}.csi` })
  expect((await f.getMetadata()).depth).toBe(9)
  const names: string[] = []
  const start = performance.now()
  await f.getLines('chr1', undefined, undefined, line => {
    names.push(line.split('\t')[3]!)
  })
  expect(performance.now() - start).toBeLessThan(2000)
  expect(names).toEqual(['r0', 'r1', 'r2', 'r3'])
}, 120_000)
