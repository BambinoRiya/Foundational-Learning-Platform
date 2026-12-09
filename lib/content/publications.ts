import type { Lang, Text } from '@/lib/i18n'

export type PublicationKind = 'analysis' | 'evidence' | 'brief' | 'agenda' | 'report' | 'protocol'

export type Publication = {
  slug: string
  /** File in public/downloads. The cover in public/covers shares its name. */
  file: string
  kind: PublicationKind
  language: Lang
  pages: number
  /** Cover height for a 720px wide cover. */
  coverHeight: number
  date?: Text
  name: Text
  /** Full title exactly as printed on the document. */
  title: string
  summary: Text
}

export const kindNames: Record<PublicationKind, Text> = {
  analysis: { en: 'Situational analysis', fr: 'Analyse situationnelle' },
  evidence: { en: 'Evidence map', fr: 'Carte des données probantes' },
  brief: { en: 'Policy brief', fr: 'Note de politique' },
  agenda: { en: 'Learning agenda', fr: 'Programme d’apprentissage' },
  report: { en: 'Report', fr: 'Rapport' },
  protocol: { en: 'Review protocol', fr: 'Protocole de revue' },
}

export const publications: Publication[] = [
  {
    slug: 'evidence-gap-map-report',
    file: 'evidence-gap-map-foundational-learning-cameroon',
    kind: 'evidence',
    language: 'en',
    pages: 26,
    coverHeight: 1018,
    date: { en: 'September 2025', fr: 'Septembre 2025' },
    name: { en: 'Evidence Gap Map report', fr: 'Rapport sur la carte des données probantes' },
    title: 'Evidence Gap Map Report: Foundational Learning in Cameroon',
    summary: {
      en: 'What has been studied on foundational learning in Cameroon, and what has not.',
      fr: 'Ce qui a été étudié sur l’apprentissage fondamental au Cameroun, et ce qui ne l’a pas été.',
    },
  },
  {
    slug: 'situational-analysis',
    file: 'situational-analysis-cameroon-en',
    kind: 'analysis',
    language: 'en',
    pages: 40,
    coverHeight: 1018,
    date: { en: 'January 2025', fr: 'Janvier 2025' },
    name: { en: 'Situational analysis', fr: 'Analyse situationnelle (anglais)' },
    title: 'Cameroon’s Situational Analysis: Exploring the Foundational Learning Data and Knowledge Ecosystem in Sub-Saharan Africa',
    summary: {
      en: 'Which foundational learning data exist in Cameroon, who holds them and how they are used.',
      fr: 'Quelles données existent sur l’apprentissage fondamental au Cameroun, qui les détient et comment elles servent.',
    },
  },
  {
    slug: 'analyse-situationnelle',
    file: 'situational-analysis-cameroon-fr',
    kind: 'analysis',
    language: 'fr',
    pages: 45,
    coverHeight: 1018,
    date: { en: 'September 2025', fr: 'Septembre 2025' },
    name: { en: 'Situational analysis (French)', fr: 'Analyse situationnelle' },
    title: 'Analyse de la Situation du Cameroun : Exploration de l’Écosystème des Données et des Connaissances sur l’Apprentissage Fondamental en Afrique Subsaharienne',
    summary: {
      en: 'The French edition of the situational analysis.',
      fr: 'L’édition française de l’analyse situationnelle du Cameroun.',
    },
  },
  {
    slug: 'policy-brief',
    file: 'policy-brief-strengthening-fln-cameroon',
    kind: 'brief',
    language: 'en',
    pages: 7,
    coverHeight: 1018,
    date: { en: 'August 2025', fr: 'Août 2025' },
    name: { en: 'Strengthening literacy and numeracy', fr: 'Renforcer la littératie et la numératie' },
    title: 'Strengthening Foundational Literacy and Numeracy in Cameroon',
    summary: {
      en: 'Seven pages of recommendations for policymakers.',
      fr: 'Sept pages de recommandations pour les décideurs.',
    },
  },
  {
    slug: 'northwest-learning-agenda',
    file: 'research-agenda-nw-region-2',
    kind: 'agenda',
    language: 'en',
    pages: 24,
    coverHeight: 1018,
    name: { en: 'Northwest learning agenda', fr: 'Programme d’apprentissage du Nord-Ouest' },
    title: 'The Bamenda Charter Research Mandate: The Northwest Regional Learning Agenda on Foundational Literacy and Numeracy',
    summary: {
      en: 'Eight priority research questions and the Evidence Rush findings behind them.',
      fr: 'Huit questions de recherche prioritaires et les résultats de l’Evidence Rush qui les sous-tendent.',
    },
  },
  {
    slug: 'centre-learning-agenda',
    file: 'cop-workshop-yaounde-learning-agenda',
    kind: 'agenda',
    language: 'en',
    pages: 25,
    coverHeight: 1018,
    date: { en: 'February 2026', fr: 'Février 2026' },
    name: { en: 'Centre learning agenda', fr: 'Programme d’apprentissage du Centre' },
    title: 'Learning Agenda. Strengthening System Learning Through Evidence: Inaugural Report of the Regional Community of Practice in the Centre Region',
    summary: {
      en: 'Six learning domains and their questions, validated in Yaoundé.',
      fr: 'Six domaines d’apprentissage et leurs questions, validés à Yaoundé.',
    },
  },
  {
    slug: 'centre-inaugural-report',
    file: 'cop-inaugural-report-2026',
    kind: 'report',
    language: 'en',
    pages: 22,
    coverHeight: 1018,
    date: { en: 'February 2026', fr: 'Février 2026' },
    name: { en: 'Centre inaugural report', fr: 'Rapport inaugural du Centre' },
    title: 'Strengthening System Learning Through Evidence: Inaugural Report of the Regional Community of Practice in the Centre Region',
    summary: {
      en: 'How the Centre community started, and what it learned first.',
      fr: 'Les débuts de la communauté du Centre et ses premiers enseignements.',
    },
  },
  {
    slug: 'dbir-cycle-1',
    file: 'design-based-implementation-research-cycle-1',
    kind: 'report',
    language: 'en',
    pages: 15,
    coverHeight: 1018,
    date: { en: 'September 2025', fr: 'Septembre 2025' },
    name: { en: 'Implementation research, cycle 1', fr: 'Recherche sur la mise en œuvre, cycle 1' },
    title: 'Design-Based Implementation Research Report, Cycle 1: Improving Collaboration through Communities of Practice to Inform Foundational Learning Policies in Cameroon',
    summary: {
      en: 'How communities of practice can improve collaboration and inform policy.',
      fr: 'Comment les communautés de pratique améliorent la collaboration et éclairent les politiques.',
    },
  },
  {
    slug: 'cross-country-analysis',
    file: 'cross-country-egm-analysis-malawi-kenya-cameroon',
    kind: 'evidence',
    language: 'en',
    pages: 30,
    coverHeight: 1018,
    date: { en: 'June 2025', fr: 'Juin 2025' },
    name: { en: 'Malawi, Kenya and Cameroon compared', fr: 'Malawi, Kenya et Cameroun comparés' },
    title: 'Cross-Country Analysis of Evidence Gap Maps in Malawi, Kenya, and Cameroon',
    summary: {
      en: 'Three countries’ evidence maps, side by side.',
      fr: 'Les cartes de données probantes de trois pays, côte à côte.',
    },
  },
  {
    slug: 'protocol-data-sharing',
    file: 'Protocol_WG1_Data_Sharing_updated_2026-09-22-1',
    kind: 'protocol',
    language: 'en',
    pages: 15,
    coverHeight: 932,
    date: { en: 'September 2026', fr: 'Septembre 2026' },
    name: { en: 'Data sharing practices', fr: 'Pratiques de partage des données' },
    title: 'Data Sharing Practices in Foundational Learning Systems: A Scoping Review of Barriers, Facilitators, Interventions, and Governance Frameworks in Sub-Saharan Africa',
    summary: {
      en: 'Northwest Working Group 1 will review what helps and hinders data sharing.',
      fr: 'Le groupe de travail 1 du Nord-Ouest étudiera ce qui favorise ou freine le partage des données.',
    },
  },
  {
    slug: 'protocol-teaching-in-emergencies',
    file: 'Protocol_WG2_NW_Teaching_Approaches_updated_2026-09-22',
    kind: 'protocol',
    language: 'en',
    pages: 14,
    coverHeight: 932,
    date: { en: 'September 2026', fr: 'Septembre 2026' },
    name: { en: 'Teaching in emergencies', fr: 'Enseigner en situation d’urgence' },
    title: 'Effectiveness of Teaching Approaches on Foundational Learning in Emergency Contexts in Sub-Saharan Africa: A Systematic Review Protocol',
    summary: {
      en: 'Northwest Working Group 2 will review which teaching approaches work in emergencies.',
      fr: 'Le groupe de travail 2 du Nord-Ouest étudiera les approches pédagogiques efficaces en situation d’urgence.',
    },
  },
  {
    slug: 'protocol-vulnerable-children',
    file: 'Protocol_WG3_NW_Vulnerable_Children_updated_2026-09-22',
    kind: 'protocol',
    language: 'en',
    pages: 18,
    coverHeight: 932,
    date: { en: 'September 2026', fr: 'Septembre 2026' },
    name: { en: 'Including vulnerable children', fr: 'Inclure les enfants vulnérables' },
    title: 'Inclusion of Vulnerable Children in Emergency Education in Sub-Saharan Africa: A Scoping Review of Approaches, Barriers, and Facilitators',
    summary: {
      en: 'Northwest Working Group 3 will review how vulnerable children are included in emergency education.',
      fr: 'Le groupe de travail 3 du Nord-Ouest étudiera l’inclusion des enfants vulnérables dans l’éducation en urgence.',
    },
  },
]

export const getPublication = (slug: string) => publications.find((p) => p.slug === slug)
export const pdfPath = (p: Publication) => `/downloads/${p.file}.pdf`
export const coverPath = (p: Publication) => `/covers/${p.file}.webp`
