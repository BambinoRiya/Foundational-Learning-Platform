import type { Text } from '@/lib/i18n'

/**
 * Every photo is stored three times in public/photos: <id>-640.webp, -1200.webp and -2000.webp.
 * `color` is the photo's average colour, shown while it loads.
 * Ids starting with nw are from the Northwest launch (Bamenda, November 2025);
 * ids starting with ce are from the evidence training in the Centre Region (Yaoundé, 2026).
 */
export type PhotoInfo = { width: number; height: number; color: string; alt: Text }

export const photos = {
  'nw-conversation': { width: 6000, height: 4000, color: '#9b9386', alt: { en: "Two participants in conversation during the Northwest launch", fr: "Deux participants en conversation pendant le lancement au Nord-Ouest" } },
  'nw-dignitaries': { width: 6000, height: 4000, color: '#958f86', alt: { en: "Dang Denis, President of the North West Union of Councils, and other dignitaries beside the flag of Cameroon", fr: "Dang Denis, président du syndicat des communes du Nord-Ouest, et d’autres personnalités près du drapeau camerounais" } },
  'nw-discussion': { width: 6000, height: 4000, color: '#857a75', alt: { en: "A working group in discussion in Bamenda", fr: "Un groupe de travail en discussion à Bamenda" } },
  'nw-family': { width: 6000, height: 4000, color: '#99807c', alt: { en: "Members and officials gather for the group photo at the Northwest launch", fr: "Membres et autorités réunis pour la photo de famille du lancement au Nord-Ouest" } },
  'nw-groupwork': { width: 6000, height: 4000, color: '#6b635e', alt: { en: "Members work around a table on the Northwest learning agenda", fr: "Des membres élaborent autour d’une table le programme d’apprentissage du Nord-Ouest" } },
  'nw-hall': { width: 6000, height: 4000, color: '#6b574e', alt: { en: "Participants seated in the hall during the Northwest launch", fr: "Des participants assis dans la salle pendant le lancement au Nord-Ouest" } },
  'nw-laptops': { width: 6000, height: 4000, color: '#827f7d', alt: { en: "Members enter findings on laptops at the Northwest launch", fr: "Des membres saisissent les résultats sur ordinateur lors du lancement au Nord-Ouest" } },
  'nw-mic': { width: 6000, height: 4000, color: '#89725d', alt: { en: "A participant speaks into a microphone at the Northwest launch in Bamenda", fr: "Une participante prend la parole au micro lors du lancement au Nord-Ouest, à Bamenda" } },
  'nw-papers': { width: 6000, height: 4000, color: '#837672', alt: { en: "Papers pass across a table covered in ndop cloth during group work", fr: "Des documents circulent sur une table recouverte de tissu ndop pendant les travaux de groupe" } },
  'nw-podium': { width: 6000, height: 4000, color: '#9e9a90', alt: { en: "A speaker addresses the Northwest launch from the podium", fr: "Un intervenant s’exprime au pupitre lors du lancement au Nord-Ouest" } },
  'nw-portrait-row': { width: 6000, height: 4000, color: '#6b595e', alt: { en: "Officials and members stand together at the Northwest launch", fr: "Autorités et membres côte à côte lors du lancement au Nord-Ouest" } },
  'nw-table-wide': { width: 6000, height: 4000, color: '#8d7976', alt: { en: "Members review documents around a table covered in ndop cloth", fr: "Des membres examinent des documents autour d’une table recouverte de tissu ndop" } },
  'ce-01': { width: 2048, height: 1536, color: '#867869', alt: { en: "Participants work on laptops during the training in Yaoundé", fr: "Des participantes travaillent sur ordinateur pendant la formation à Yaoundé" } },
  'ce-02': { width: 2048, height: 1536, color: '#7c7468', alt: { en: "Participants follow a practical exercise on laptops", fr: "Des participants suivent un exercice pratique sur ordinateur" } },
  'ce-03': { width: 2048, height: 1536, color: '#9d8675', alt: { en: "A participant smiles across a busy table of laptops", fr: "Une participante sourit au milieu d’une table de travail" } },
  'ce-04': { width: 2048, height: 1536, color: '#9a8477', alt: { en: "A facilitator explains what counts as evidence", fr: "Un formateur explique ce qu’est une donnée probante" } },
  'ce-05': { width: 2048, height: 1536, color: '#7f685c', alt: { en: "A facilitator points to the screen during a session", fr: "Un formateur montre l’écran pendant une séance" } },
  'ce-06': { width: 2048, height: 1536, color: '#746c63', alt: { en: "A participant at work in the training room", fr: "Un participant au travail dans la salle de formation" } },
  'ce-07': { width: 2048, height: 1536, color: '#9b7f79', alt: { en: "Two participants listen closely to a presentation", fr: "Deux participantes écoutent attentivement une présentation" } },
  'ce-08': { width: 2048, height: 1536, color: '#a27c78', alt: { en: "Two participants, one taking notes", fr: "Deux participantes, dont l’une prend des notes" } },
  'ce-09': { width: 2048, height: 1536, color: '#86766a', alt: { en: "A participant listens with hands folded on the table", fr: "Un participant écoute, les mains jointes sur la table" } },
  'ce-10': { width: 2048, height: 1536, color: '#8b8581', alt: { en: "A facilitator presents Evidence Rush findings", fr: "Un formateur présente les résultats de l’Evidence Rush" } },
  'ce-11': { width: 2048, height: 1536, color: '#8a7b6b', alt: { en: "Two participants during an exercise", fr: "Deux participants pendant un exercice" } },
  'ce-12': { width: 2048, height: 1536, color: '#8f8882', alt: { en: "A facilitator explains data synthesis", fr: "Un formateur explique la synthèse des données" } },
  'ce-13': { width: 2048, height: 1536, color: '#877a6d', alt: { en: "Two participants listen during a session", fr: "Deux participants écoutent pendant une séance" } },
  'ce-14': { width: 2048, height: 1536, color: '#786c61', alt: { en: "Two participants follow the discussion", fr: "Deux participants suivent la discussion" } },
  'ce-15': { width: 2048, height: 1536, color: '#7e6e5f', alt: { en: "Two participants, one reading a screen", fr: "Deux participants, dont l’une lit un écran" } },
  'ce-16': { width: 2048, height: 1536, color: '#857465', alt: { en: "Two participants concentrate on an exercise", fr: "Deux participants concentrés sur un exercice" } },
  'ce-17': { width: 2048, height: 1536, color: '#827264', alt: { en: "A participant reflects while following a session", fr: "Un participant réfléchit en suivant une séance" } },
  'ce-18': { width: 2048, height: 1536, color: '#806a58', alt: { en: "Participants screen studies side by side", fr: "Des participants trient des études côte à côte" } },
  'ce-19': { width: 2048, height: 1536, color: '#a9937f', alt: { en: "Two participants work through search results", fr: "Deux participants parcourent des résultats de recherche" } },
  'ce-20': { width: 2048, height: 1536, color: '#a68370', alt: { en: "A participant reads at a laptop by the window", fr: "Un participant lit sur son ordinateur près de la fenêtre" } },
  'ce-21': { width: 2048, height: 1536, color: '#ac8c7b', alt: { en: "A participant works at a laptop by the window", fr: "Un participant travaille sur son ordinateur près de la fenêtre" } },
  'ce-22': { width: 2048, height: 1536, color: '#8e826f', alt: { en: "A participant in a patterned shirt listens", fr: "Un participant en chemise à motifs écoute" } },
  'ce-23': { width: 2048, height: 1536, color: '#807563', alt: { en: "A participant in a patterned shirt works on a laptop", fr: "Un participant en chemise à motifs travaille sur ordinateur" } },
  'ce-24': { width: 2048, height: 1536, color: '#7f6a61', alt: { en: "A participant checks a detail on a phone", fr: "Un participant vérifie un détail sur son téléphone" } },
  'ce-26': { width: 2048, height: 1536, color: '#9c876c', alt: { en: "A participant in a green headwrap takes part in an exercise", fr: "Une participante en foulard vert prend part à un exercice" } },
  'ce-27': { width: 2048, height: 1536, color: '#a38a6d', alt: { en: "A participant in a green headwrap looks up from the session", fr: "Une participante en foulard vert lève les yeux pendant la séance" } },
  'ce-28': { width: 2048, height: 1536, color: '#9e8d7b', alt: { en: "Participants follow the presentation from the table", fr: "Des participants suivent la présentation depuis la table" } },
  'ce-30': { width: 2048, height: 1536, color: '#a2978d', alt: { en: "A facilitator explains a forest plot", fr: "Un formateur explique un graphique en forêt" } },
  'ce-31': { width: 2048, height: 1536, color: '#968e7f', alt: { en: "A facilitator points out results on the screen", fr: "Un formateur commente des résultats à l’écran" } },
  'ce-32': { width: 2048, height: 1536, color: '#898376', alt: { en: "A facilitator traces a line of results on the screen", fr: "Un formateur suit une ligne de résultats à l’écran" } },
  'ce-33': { width: 2048, height: 1536, color: '#887c6b', alt: { en: "A facilitator makes a point about the results", fr: "Un formateur insiste sur un résultat" } },
  'ce-34': { width: 2048, height: 1536, color: '#9c9481', alt: { en: "A facilitator points to a study on the screen", fr: "Un formateur montre une étude à l’écran" } },
  'ce-35': { width: 2048, height: 1536, color: '#948d7c', alt: { en: "A facilitator walks through a table of studies", fr: "Un formateur détaille un tableau d’études" } },
  'ce-36': { width: 2048, height: 1536, color: '#a28e79', alt: { en: "A facilitator explains a synthesis to the group", fr: "Un formateur explique une synthèse au groupe" } },
  'ce-37': { width: 2048, height: 1536, color: '#a2917c', alt: { en: "A facilitator comments on an analysis", fr: "Un formateur commente une analyse" } },
  'ce-38': { width: 2048, height: 1536, color: '#786f6a', alt: { en: "A facilitator presents beside the project banner", fr: "Présentation près de la bannière du projet" } },
  'ce-39': { width: 2048, height: 1536, color: '#917663', alt: { en: "A participant makes an argument during a discussion", fr: "Un participant défend un argument pendant une discussion" } },
  'ce-40': { width: 2048, height: 1536, color: '#846a5a', alt: { en: "A participant explains an idea with open hands", fr: "Un participant explique une idée avec les mains" } },
  'ce-41': { width: 2048, height: 1536, color: '#9e8982', alt: { en: "The group follows a session on selecting studies", fr: "Le groupe suit une séance sur la sélection des études" } },
  'ce-42': { width: 2048, height: 1536, color: '#98857a', alt: { en: "Participants at work around the training room", fr: "Des participants au travail dans la salle de formation" } },
  'ce-43': { width: 2048, height: 1536, color: '#a18c7f', alt: { en: "A facilitator teaches the basics of searching for studies", fr: "Un formateur enseigne les bases de la recherche d’études" } },
  'ce-44': { width: 2048, height: 1536, color: '#a69285', alt: { en: "A facilitator explains search terms to the group", fr: "Un formateur explique les termes de recherche au groupe" } },
} satisfies Record<string, PhotoInfo>

export type PhotoId = keyof typeof photos
