import type { Text } from '@/lib/i18n'

/**
 * Data sources that can inform foundational learning work in Cameroon.
 * From "FLN data sources in Cameroon" (8 December 2026). Links were opened again
 * that day: the statistics institute had moved most of its files, so those
 * addresses were updated, and links that no longer open were removed.
 */
export type SourceGroup = 'government' | 'households' | 'learning' | 'international' | 'community'
export type Access = 'open' | 'register' | 'soon' | 'request'

export type Source = {
  group: SourceGroup
  name: Text
  holds: Text
  producer: string | Text
  access: Access
  links: { label: Text; url: string }[]
}

export const sourceGroups: { id: SourceGroup; name: Text; note: Text }[] = [
  {
    id: 'government',
    name: { en: 'Government records', fr: 'Données administratives' },
    note: { en: 'Enrolment, teachers and schools', fr: 'Effectifs, enseignants et écoles' },
  },
  {
    id: 'households',
    name: { en: 'Household surveys', fr: 'Enquêtes auprès des ménages' },
    note: { en: 'Literacy, poverty and home life', fr: 'Alphabétisation, pauvreté et vie familiale' },
  },
  {
    id: 'learning',
    name: { en: 'Learning assessments', fr: 'Évaluations des acquis' },
    note: { en: 'What children can read and count', fr: 'Ce que les enfants savent lire et compter' },
  },
  {
    id: 'international',
    name: { en: 'International databases', fr: 'Bases internationales' },
    note: { en: 'Figures you can compare across countries', fr: 'Des chiffres comparables entre pays' },
  },
  {
    id: 'community',
    name: { en: 'Community research', fr: 'Travaux de la communauté' },
    note: { en: 'Produced by the CoPs and eBASE Africa', fr: 'Produits par les CoP et eBASE Africa' },
  },
]

export const accessNames: Record<Access, Text> = {
  open: { en: 'Open', fr: 'Libre' },
  register: { en: 'Free account', fr: 'Compte gratuit' },
  soon: { en: 'Coming', fr: 'À venir' },
  request: { en: 'On request', fr: 'Sur demande' },
}

const ins = 'https://ins-cameroun.cm/wp-content/uploads'
const library = 'https://docs.unlockingdata.africa/lib'
const same = (s: string): Text => ({ en: s, fr: s })
const english: Text = { en: 'English', fr: 'Anglais' }
const french: Text = { en: 'French', fr: 'Français' }
const open: Text = { en: 'Website', fr: 'Site web' }

export const sources: Source[] = [
  {
    group: 'government',
    name: { en: 'MINEDUB statistical yearbooks', fr: 'Annuaires statistiques du MINEDUB' },
    holds: {
      en: 'Pre-primary, primary and literacy classes: enrolment, teachers and schools by region.',
      fr: 'Maternelle, primaire et alphabétisation : effectifs, enseignants et écoles par région.',
    },
    producer: 'MINEDUB',
    access: 'open',
    links: [
      { label: same('2021/2022'), url: `${ins}/2025/06/Annuaire_Statistique_francais.pdf` },
      { label: same('2020/2021'), url: `${ins}/2025/06/MINEDUB_Annuaire_statistique_2020_2021_01.pdf` },
      { label: same('2019/2020'), url: `${ins}/2025/06/MINEDUB_Annuaire_statistique_2019_2020_01.pdf` },
      { label: same('2017/2018'), url: `${ins}/2025/06/Annuaire_MINEDUB_2017-2018__2_.pdf` },
    ],
  },
  {
    group: 'government',
    name: { en: 'School census analysis', fr: 'Analyse du recensement scolaire' },
    holds: { en: 'What the annual school census shows.', fr: 'Ce que montre le recensement scolaire annuel.' },
    producer: 'MINEDUB',
    access: 'open',
    links: [
      { label: same('2021/2022'), url: `${ins}/2025/06/Rapport_Analyse_francais.pdf` },
      { label: same('2020/2021'), url: `${ins}/2025/06/MINEDUB_Rapport_Analyse_2020_2021_01.pdf` },
    ],
  },
  {
    group: 'government',
    name: { en: 'School map leaflet 2021/2022', fr: 'Dépliant de la carte scolaire 2021/2022' },
    holds: { en: 'Basic education in figures, on one leaflet.', fr: 'L’éducation de base en chiffres, sur un dépliant.' },
    producer: 'MINEDUB',
    access: 'open',
    links: [{ label: { en: 'Leaflet', fr: 'Dépliant' }, url: `${ins}/2025/06/Depliant_francais.pdf` }],
  },
  {
    group: 'government',
    name: { en: 'Education sector yearbook 2021/2022', fr: 'Annuaire sectoriel de l’éducation 2021/2022' },
    holds: {
      en: 'All education levels across ministries, with SDG 4 indicators.',
      fr: 'Tous les niveaux d’enseignement, avec les indicateurs de l’ODD 4.',
    },
    producer: { en: 'Education ministries, GPE', fr: 'Ministères de l’Éducation, GPE' },
    access: 'open',
    links: [
      { label: { en: 'Yearbook', fr: 'Annuaire' }, url: `${ins}/2025/06/Annuaire-Sectoriel-de-lEducation-et-Formation-CMR-2022-VF-13.11.2023.pdf` },
      { label: { en: 'Analysis', fr: 'Analyse' }, url: `${ins}/2025/07/Rapport-Sectoriel-de-lEducation-et-Formation-CMR-2022-VF-13.11.2023-1.pdf` },
    ],
  },
  {
    group: 'government',
    name: { en: 'MINESEC statistical yearbooks', fr: 'Annuaires statistiques du MINESEC' },
    holds: {
      en: 'Secondary enrolment, classrooms, staff and official examination results.',
      fr: 'Effectifs du secondaire, salles de classe, personnel et résultats des examens officiels.',
    },
    producer: 'MINESEC',
    access: 'open',
    links: [
      { label: same('2020/2021'), url: `${ins}/2025/06/Annuaire-Statistique-MINESEC_2020-2021.pdf` },
      { label: same('2012/2013'), url: `${ins}/2025/06/Annuaire_Statistique_Minesec_2012-2013.pdf` },
    ],
  },
  {
    group: 'government',
    name: { en: 'SIGE information system', fr: 'Système d’information SIGE' },
    holds: {
      en: 'The education management information system. It has no public portal yet.',
      fr: 'Le système d’information et de gestion de l’éducation. Pas encore de portail public.',
    },
    producer: 'MINEDUB',
    access: 'request',
    links: [],
  },
  {
    group: 'households',
    name: { en: 'Demographic and Health Survey 2018', fr: 'Enquête démographique et de santé 2018' },
    holds: {
      en: 'Households and individuals, surveyed from June 2018 to January 2019.',
      fr: 'Ménages et individus, enquêtés de juin 2018 à janvier 2019.',
    },
    producer: 'INS, DHS Program',
    access: 'register',
    links: [
      { label: { en: 'Dataset', fr: 'Données' }, url: 'https://dhsprogram.com/data/dataset/Cameroon_Standard-DHS_2018.cfm' },
      { label: { en: 'Summary', fr: 'Synthèse' }, url: 'https://www.dhsprogram.com/pubs/pdf/SR266/SR266.pdf' },
      { label: { en: 'World Bank entry', fr: 'Fiche Banque mondiale' }, url: 'https://microdata.worldbank.org/catalog/3717' },
    ],
  },
  {
    group: 'households',
    name: { en: 'DHS and MICS 2011', fr: 'EDS et MICS 2011' },
    holds: {
      en: 'The fourth DHS combined with the fourth MICS round.',
      fr: 'La quatrième EDS combinée au quatrième cycle MICS.',
    },
    producer: 'INS, ICF',
    access: 'register',
    links: [{ label: { en: 'Dataset', fr: 'Données' }, url: 'https://microdata.worldbank.org/catalog/1564' }],
  },
  {
    group: 'households',
    name: same('MICS5 2014'),
    holds: {
      en: 'National, urban and rural estimates, and for twelve survey regions.',
      fr: 'Estimations nationales, urbaines et rurales, et pour douze régions d’enquête.',
    },
    producer: 'INS, UNICEF',
    access: 'register',
    links: [{ label: { en: 'Dataset', fr: 'Données' }, url: 'https://microdata.worldbank.org/index.php/catalog/2895' }],
  },
  {
    group: 'households',
    name: same('MICS7'),
    holds: {
      en: 'Field data collection was ending in 2026. Results are not published yet.',
      fr: 'La collecte sur le terrain s’achevait en 2026. Les résultats ne sont pas encore publiés.',
    },
    producer: 'INS, UNICEF',
    access: 'soon',
    links: [{ label: { en: 'INS interview', fr: 'Entretien de l’INS' }, url: `${ins}/2026/06/ITV_MICS7_ameroun.pdf` }],
  },
  {
    group: 'households',
    name: { en: 'Household living conditions (ECAM5)', fr: 'Conditions de vie des ménages (ECAM5)' },
    holds: {
      en: 'Living conditions and poverty in 2021/2022. Not comparable with earlier rounds.',
      fr: 'Conditions de vie et pauvreté en 2021/2022. Non comparable aux éditions précédentes.',
    },
    producer: { en: 'INS, World Bank', fr: 'INS, Banque mondiale' },
    access: 'open',
    links: [
      { label: { en: 'Leaflet (English)', fr: 'Dépliant (anglais)' }, url: `${ins}/2025/07/Depliant-Ecam-5-En.pdf` },
      { label: { en: 'Leaflet (French)', fr: 'Dépliant (français)' }, url: `${ins}/2025/07/Depliant-Ecam-5-Fr.pdf` },
      { label: { en: 'Poverty assessment', fr: 'Évaluation de la pauvreté' }, url: 'https://openknowledge.worldbank.org/bitstreams/f3d7708a-78b7-40f1-8734-04424505bc6c/download' },
    ],
  },
  {
    group: 'households',
    name: { en: 'Employment survey (EESI3)', fr: 'Enquête sur l’emploi (EESI3)' },
    holds: {
      en: 'Employment and the informal sector, with a chapter on school mobility.',
      fr: 'Emploi et secteur informel, avec un chapitre sur la mobilité scolaire.',
    },
    producer: 'INS',
    access: 'open',
    links: [
      { label: english, url: `${ins}/2025/07/EESI3_Rapport-principal_Emploi_VA.pdf` },
      { label: french, url: `${ins}/2025/07/EESI3_Rapport-principal_Emploi_VF.pdf` },
    ],
  },
  {
    group: 'learning',
    name: { en: 'PASEC 2019 international report', fr: 'Rapport international PASEC 2019' },
    holds: {
      en: 'Primary school performance in fourteen countries, Cameroon included.',
      fr: 'Les performances au primaire dans quatorze pays, dont le Cameroun.',
    },
    producer: 'CONFEMEN (PASEC)',
    access: 'open',
    links: [{ label: { en: 'Report', fr: 'Rapport' }, url: 'https://www.gpekix.org/sites/default/files/Media%20Document/RapportPasec2019_Web.pdf' }],
  },
  {
    group: 'learning',
    name: { en: 'PASEC 2014 international report', fr: 'Rapport international PASEC 2014' },
    holds: {
      en: 'Primary school skills and what drives them, in ten countries.',
      fr: 'Compétences au primaire et facteurs de réussite, dans dix pays.',
    },
    producer: 'CONFEMEN (PASEC)',
    access: 'open',
    links: [
      { label: { en: 'Report', fr: 'Rapport' }, url: 'https://www.gpekix.org/sites/default/files/Media%20Document/RapportPasec2014_FR_BD1.pdf' },
      { label: { en: 'Cameroon slides', fr: 'Présentation Cameroun' }, url: 'https://slidetodoc.com/restitution-du-rapport-national-du-cameroun-pasec-2014/' },
    ],
  },
  {
    group: 'learning',
    name: { en: 'PASEC programme', fr: 'Programme PASEC' },
    holds: {
      en: 'Data access and new releases from the PASEC team.',
      fr: 'Accès aux données et nouvelles publications de l’équipe PASEC.',
    },
    producer: 'CONFEMEN (PASEC)',
    access: 'request',
    links: [{ label: open, url: 'http://www.pasec.confemen.org' }],
  },
  {
    group: 'learning',
    name: { en: 'Early grade reading, Bui division', fr: 'Lecture en début de scolarité, département du Bui' },
    holds: {
      en: 'Reading results from a school feeding project. Local, not national.',
      fr: 'Résultats en lecture d’un projet d’alimentation scolaire. Locaux, non nationaux.',
    },
    producer: 'Nascent Solutions',
    access: 'open',
    links: [
      { label: { en: 'Baseline', fr: 'Étude initiale' }, url: 'https://docs.aiddata.org/ad4/pdfs/usaid-archive/txt/PA00XFH9.txt' },
      { label: { en: 'Endline', fr: 'Étude finale' }, url: 'https://docs.aiddata.org/ad4/pdfs/usaid-archive/txt/PA00XFHC.txt' },
    ],
  },
  {
    group: 'learning',
    name: { en: 'GCE examination results', fr: 'Résultats du GCE' },
    holds: {
      en: 'Ordinary Level, Advanced Level and technical examinations.',
      fr: 'Examens Ordinary Level, Advanced Level et techniques.',
    },
    producer: 'GCE Board',
    access: 'open',
    links: [{ label: open, url: 'http://camgceb.org' }],
  },
  {
    group: 'learning',
    name: { en: 'Baccalauréat and Probatoire results', fr: 'Résultats du Baccalauréat et du Probatoire' },
    holds: { en: 'Press analysis of the 2025 session.', fr: 'Analyse de la session 2025 par la presse.' },
    producer: 'OBC',
    access: 'open',
    links: [{ label: { en: 'Article', fr: 'Article' }, url: 'https://cameroon-tribune.cm/article.html/75636/en.html/details_2' }],
  },
  {
    group: 'international',
    name: { en: 'UNESCO data browser', fr: 'Explorateur de données de l’UNESCO' },
    holds: {
      en: 'Education indicators from the annual UNESCO survey.',
      fr: 'Indicateurs d’éducation issus de l’enquête annuelle de l’UNESCO.',
    },
    producer: 'UNESCO UIS',
    access: 'open',
    links: [{ label: open, url: 'https://databrowser.uis.unesco.org/' }],
  },
  {
    group: 'international',
    name: { en: 'SDG 4 Knowledge Hub, Cameroon', fr: 'Pôle de connaissances ODD 4, Cameroun' },
    holds: {
      en: 'A gateway to plans, inequality data and child indicators.',
      fr: 'Un portail vers les plans, les données sur les inégalités et les indicateurs sur l’enfance.',
    },
    producer: 'UNESCO',
    access: 'open',
    links: [{ label: open, url: 'https://knowledgehub.sdg4education2030.org/country/CM' }],
  },
  {
    group: 'international',
    name: { en: 'UNICEF data for Cameroon', fr: 'Données de l’UNICEF pour le Cameroun' },
    holds: {
      en: 'Child indicators and links to the MICS surveys.',
      fr: 'Indicateurs sur l’enfance et liens vers les enquêtes MICS.',
    },
    producer: 'UNICEF',
    access: 'open',
    links: [{ label: open, url: 'https://data.unicef.org/country/cmr/' }],
  },
  {
    group: 'international',
    name: same('Planipolis'),
    holds: { en: 'National education plans and policies.', fr: 'Plans et politiques nationaux d’éducation.' },
    producer: 'UNESCO IIEP',
    access: 'open',
    links: [{ label: open, url: 'https://planipolis.iiep.unesco.org' }],
  },
  {
    group: 'international',
    name: { en: 'World Bank Microdata Library', fr: 'Microdonnées de la Banque mondiale' },
    holds: {
      en: 'Survey files and documentation, including DHS and MICS.',
      fr: 'Fichiers d’enquêtes et documentation, dont EDS et MICS.',
    },
    producer: { en: 'World Bank', fr: 'Banque mondiale' },
    access: 'register',
    links: [{ label: open, url: 'https://microdata.worldbank.org' }],
  },
  {
    group: 'international',
    name: same('GPE KIX'),
    holds: {
      en: 'Knowledge from education partners, including the PASEC reports.',
      fr: 'Connaissances des partenaires de l’éducation, dont les rapports PASEC.',
    },
    producer: 'GPE KIX',
    access: 'open',
    links: [{ label: open, url: 'https://www.gpekix.org' }],
  },
  {
    group: 'community',
    name: { en: 'Situational analysis', fr: 'Analyse situationnelle' },
    holds: {
      en: 'The foundational learning data landscape in Cameroon.',
      fr: 'Le paysage des données sur l’apprentissage fondamental au Cameroun.',
    },
    producer: 'eBASE Africa, UDI',
    access: 'open',
    links: [
      { label: english, url: `${library}/NXKXXG66` },
      { label: french, url: `${library}/FNHGA6JZ` },
    ],
  },
  {
    group: 'community',
    name: { en: 'Evidence Gap Map', fr: 'Carte des données probantes' },
    holds: {
      en: 'A systematic map of studies on foundational learning.',
      fr: 'Une carte systématique des études sur l’apprentissage fondamental.',
    },
    producer: 'eBASE Africa, UDI',
    access: 'open',
    links: [
      { label: english, url: `${library}/7Z4NBDB7` },
      { label: french, url: `${library}/HUQIVVBF` },
    ],
  },
  {
    group: 'community',
    name: { en: 'Northwest learning agenda report', fr: 'Rapport du programme d’apprentissage du Nord-Ouest' },
    holds: { en: 'The priority questions set in Bamenda.', fr: 'Les questions prioritaires fixées à Bamenda.' },
    producer: 'eBASE Africa, CoP',
    access: 'open',
    links: [
      { label: english, url: `${library}/RCBBEU7D` },
      { label: french, url: `${library}/CJNDKJCC` },
    ],
  },
  {
    group: 'community',
    name: { en: 'Centre learning agenda report', fr: 'Rapport du programme d’apprentissage du Centre' },
    holds: { en: 'The priority domains validated in Yaoundé.', fr: 'Les domaines prioritaires validés à Yaoundé.' },
    producer: 'eBASE Africa, CoP',
    access: 'open',
    links: [
      { label: english, url: `${library}/6EEXP6TF` },
      { label: french, url: `${library}/VDZ4UTNR` },
    ],
  },
  {
    group: 'community',
    name: { en: 'Implementation research cycles', fr: 'Cycles de recherche sur la mise en œuvre' },
    holds: {
      en: 'What each design-based research cycle taught the communities.',
      fr: 'Ce que chaque cycle de recherche a appris aux communautés.',
    },
    producer: 'eBASE Africa, CoP',
    access: 'open',
    links: [
      { label: { en: 'Cycle 1', fr: 'Cycle 1 (anglais)' }, url: `${library}/JB98ZXEI` },
      { label: { en: 'Cycle 2', fr: 'Cycle 2 (anglais)' }, url: `${library}/GHWE5G33` },
      { label: { en: 'Cycle 2 (French)', fr: 'Cycle 2 (français)' }, url: `${library}/WFHWU478` },
    ],
  },
]
