import type { Text } from '@/lib/i18n'

/**
 * Every figure in the "PASEC Data" sheet of PASEC Cameroon Dashboard.xlsx, as published by PASEC.
 * The site only works out simple differences between them.
 */
export type Pair = { reading: number; maths: number }
export type Subject = keyof Pair

/** Cameroon next to the average of the countries that took part. `mean` is missing where the sheet has no figure. */
export type Versus = { cameroon: Pair; mean?: Pair }

export type GapId = 'private' | 'urban' | 'girls'

export type Level = {
  id: 'class-2' | 'class-6' | 'teachers'
  name: Text
  scores: { year: number; cameroon: Pair }[]
  /** Average of the countries that took part, 2024. */
  mean: Pair
  /** Points, 2024: girls minus boys, urban minus rural, private minus public. */
  gaps: Partial<Record<GapId, Versus>>
  /** Points, 2024: went to pre-primary minus did not. */
  prePrimary?: Versus
}

export const levels: Level[] = [
  {
    id: 'class-2',
    name: { en: 'Class 2', fr: '2e année' },
    scores: [
      { year: 2014, cameroon: { reading: 502.4, maths: 502.7 } },
      { year: 2019, cameroon: { reading: 522.2, maths: 516.7 } },
      { year: 2024, cameroon: { reading: 539.2, maths: 510 } },
    ],
    mean: { reading: 577.7, maths: 548.3 },
    gaps: {
      private: { cameroon: { reading: 140.7, maths: 100.5 } },
      urban: { cameroon: { reading: 35.5, maths: 24.2 }, mean: { reading: 36, maths: 27.7 } },
      girls: { cameroon: { reading: -0.6, maths: -12 }, mean: { reading: 3.7, maths: -7.4 } },
    },
    prePrimary: { cameroon: { reading: 65.4, maths: 63.8 }, mean: { reading: 44.9, maths: 26.8 } },
  },
  {
    id: 'class-6',
    name: { en: 'Class 6', fr: '6e année' },
    scores: [
      { year: 2014, cameroon: { reading: 517.5, maths: 489.5 } },
      { year: 2019, cameroon: { reading: 529.7, maths: 488.1 } },
      { year: 2024, cameroon: { reading: 505.2, maths: 477 } },
    ],
    mean: { reading: 496, maths: 472.1 },
    gaps: {
      private: { cameroon: { reading: 90.6, maths: 97.8 } },
      urban: { cameroon: { reading: 50.8, maths: 21.5 }, mean: { reading: 26.3, maths: -0.7 } },
      girls: { cameroon: { reading: -1.1, maths: -10 }, mean: { reading: 3.8, maths: 0.6 } },
    },
    prePrimary: { cameroon: { reading: 28.4, maths: 6.3 }, mean: { reading: 16.4, maths: 8.4 } },
  },
  {
    id: 'teachers',
    name: { en: 'Teachers', fr: 'Enseignants' },
    scores: [{ year: 2024, cameroon: { reading: 501.4, maths: 482 } }],
    mean: { reading: 476, maths: 469.4 },
    gaps: {
      urban: { cameroon: { reading: 6.3, maths: -12.7 }, mean: { reading: 16.6, maths: 9.5 } },
      girls: { cameroon: { reading: -10.3, maths: -19.7 }, mean: { reading: 21.2, maths: -39.6 } },
    },
  },
]

/** `ahead` names the group in front when the difference is positive, `behind` when it is negative. */
export const gapNames: Record<GapId, { name: Text; ahead: Text; behind: Text }> = {
  private: {
    name: { en: 'Private and public schools', fr: 'Écoles privées et publiques' },
    ahead: { en: 'Private', fr: 'Privé' },
    behind: { en: 'Public', fr: 'Public' },
  },
  urban: {
    name: { en: 'Urban and rural schools', fr: 'Écoles urbaines et rurales' },
    ahead: { en: 'Urban', fr: 'Urbain' },
    behind: { en: 'Rural', fr: 'Rural' },
  },
  girls: {
    name: { en: 'Girls and boys', fr: 'Filles et garçons' },
    ahead: { en: 'Girls', fr: 'Filles' },
    behind: { en: 'Boys', fr: 'Garçons' },
  },
}

/** The same comparison, for teachers. */
export const teacherGapNames: typeof gapNames.girls = {
  name: { en: 'Women and men', fr: 'Femmes et hommes' },
  ahead: { en: 'Women', fr: 'Femmes' },
  behind: { en: 'Men', fr: 'Hommes' },
}

/**
 * Chart colours. Reading is the brand green. Maths is a warmer step of the brand brown:
 * #4b371c reads as black beside the axes and is too grey to pass the colour-blind checks for charts.
 */
export const subjects = {
  reading: { name: { en: 'Reading', fr: 'Lecture' }, color: '#009e60' },
  maths: { name: { en: 'Maths', fr: 'Mathématiques' }, color: '#8f4d16' },
} satisfies Record<Subject, { name: Text; color: string }>

export const pasecNote: Text = {
  en: 'Average scores on the PASEC scale, where 500 is the regional reference. Source: the platform’s PASEC Cameroon data file.',
  fr: 'Scores moyens sur l’échelle PASEC, dont la référence régionale est de 500. Source : fichier de données PASEC Cameroun de la plateforme.',
}
