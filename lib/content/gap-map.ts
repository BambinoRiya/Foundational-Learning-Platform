import type { Text } from '@/lib/i18n'

/**
 * Studies in each square of the Evidence Gap Map, counted from public/egm/index.html.
 * Rows are the 13 interventions and columns the 10 outcomes, in the order of the map.
 * Each row is written as one digit per square in base 36, so "e" means 14.
 */
type FocusId = 'all' | 'literacy' | 'numeracy' | 'both' | 'social'

export type Focus = {
  id: FocusId
  name: Text
  /** Filter number used inside the map. Empty for all studies. */
  filter: number[]
  studies: number
  grid: string[]
}

export const focuses: Focus[] = [
  {
    id: 'all',
    name: { en: 'All studies', fr: 'Toutes les études' },
    filter: [],
    studies: 152,
    grid: ['3400010101', 'e503021204', 'b010021001', '3000001000', '8402030104', '6420011001', '4220002003', '0000000000', '4300002010', '6300005121', '1110000000', '3010031100', 'ec00061028'],
  },
  {
    id: 'literacy',
    name: { en: 'Literacy', fr: 'Littératie' },
    filter: [17065416],
    studies: 52,
    grid: ['1000000000', 'b000020000', '9000011000', '2000000000', '6000020000', '4000010000', '3010000000', '0000000000', '2000000000', '2000000000', '1000000000', '3000000000', '8000020001'],
  },
  {
    id: 'numeracy',
    name: { en: 'Numeracy', fr: 'Numératie' },
    filter: [17065417],
    studies: 17,
    grid: ['0200000000', '0300000000', '0000000000', '0000000000', '0200000000', '0310000000', '0100000000', '0000000000', '0100000000', '0000000000', '0100000000', '0000000000', '0500000000'],
  },
  {
    id: 'both',
    name: { en: 'Both together', fr: 'Les deux à la fois' },
    filter: [17065418],
    studies: 56,
    grid: ['2200010101', '2203001203', '0000000000', '1000001000', '1102010004', '2100001001', '1100002002', '0000000000', '2200002010', '2300004021', '0000000000', '0000020000', '6600011015'],
  },
  {
    id: 'social',
    name: { en: 'Social and emotional', fr: 'Socio-émotionnel' },
    filter: [17065419],
    studies: 14,
    grid: ['0000000000', '0000000000', '0010000001', '0000000000', '0000000000', '0120000000', '0010000000', '0000000000', '0000000000', '0000001100', '0010000000', '0000011000', '0000020011'],
  },
]

export const gridCounts = (focus: Focus) => focus.grid.map((row) => [...row].map((c) => parseInt(c, 36)))
export const emptySquares = (focus: Focus) => gridCounts(focus).flat().filter((n) => n === 0).length
export const totalSquares = 130
