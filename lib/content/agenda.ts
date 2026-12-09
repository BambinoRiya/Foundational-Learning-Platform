import type { Text } from '@/lib/i18n'

/** The eight questions adopted by the Northwest community in November 2025. The short labels are ours. */
export const northwestQuestions = [
  {
    icon: 'stay',
    label: { en: 'Keeping teachers', fr: 'Garder les enseignants' },
    question: { en: 'How can we strengthen teacher retention, especially in rural areas?', fr: 'Comment mieux retenir les enseignants, surtout en zone rurale ?' },
  },
  {
    icon: 'share',
    label: { en: 'Sharing data safely', fr: 'Partager en confiance' },
    question: { en: 'How can we motivate data actors to share data in a trustworthy, timely and safe manner?', fr: 'Comment motiver les acteurs à partager des données fiables, à temps et en sécurité ?' },
  },
  {
    icon: 'knowhow',
    label: { en: 'What teachers know and do', fr: 'Savoirs et pratiques' },
    question: { en: 'How can we effectively collect and use data on teachers’ knowledge, attitude and practice?', fr: 'Comment recueillir et utiliser efficacement les données sur les connaissances, attitudes et pratiques des enseignants ?' },
  },
  {
    icon: 'disability',
    label: { en: 'Learners with disabilities', fr: 'Élèves en situation de handicap' },
    question: { en: 'How can educational institutions adapt to better accommodate learners with disabilities?', fr: 'Comment les établissements peuvent-ils mieux accueillir les élèves en situation de handicap ?' },
  },
  {
    icon: 'results',
    label: { en: 'Falling results', fr: 'Acquis en baisse' },
    question: { en: 'Why are FLN outcomes declining despite the increasing number of trained teachers?', fr: 'Pourquoi les acquis fondamentaux reculent-ils alors que le nombre d’enseignants formés augmente ?' },
  },
  {
    icon: 'parents',
    label: { en: 'Parents and caregivers', fr: 'Parents et tuteurs' },
    question: { en: 'How can we strengthen parental and caregiver involvement in children’s learning?', fr: 'Comment renforcer l’implication des parents et des tuteurs dans l’apprentissage des enfants ?' },
  },
  {
    icon: 'factors',
    label: { en: 'What matters most', fr: 'Ce qui compte le plus' },
    question: { en: 'Which factors most influence learning outcomes in the Northwest Region?', fr: 'Quels facteurs influencent le plus les acquis des élèves dans la région du Nord-Ouest ?' },
  },
  {
    icon: 'support',
    label: { en: 'Support for data users', fr: 'Appui aux acteurs' },
    question: { en: 'What support do FLN stakeholders need to produce, report, share and use data effectively?', fr: 'De quel appui les acteurs ont-ils besoin pour produire, transmettre, partager et utiliser les données ?' },
  },
] as const satisfies { icon: string; label: Text; question: Text }[]

export type Rating = 'strong' | 'partial' | 'weak'

export const ratingNames: Record<Rating, Text> = {
  strong: { en: 'Strong', fr: 'Solides' },
  partial: { en: 'Partial', fr: 'Partielles' },
  weak: { en: 'Weak', fr: 'Faibles' },
}

export type DomainIcon = 'governance' | 'teaching' | 'inclusion' | 'community' | 'finance' | 'technology'

export type Domain = {
  icon: DomainIcon
  name: Text
  northwest: Rating
  centre: Rating
  questions: Text[]
}

/** Six domains: Evidence Rush ratings for both regions, and the Centre region's questions. */
export const domains: Domain[] = [
  {
    icon: 'governance',
    name: { en: 'Governance and system coherence', fr: 'Gouvernance et cohérence du système' },
    northwest: 'partial',
    centre: 'partial',
    questions: [
      { en: 'How do coordination and accountability arrangements across central, decentralised and school levels affect foundational learning outcomes?', fr: 'Comment la coordination et la redevabilité aux niveaux central, décentralisé et scolaire influencent-elles les acquis fondamentaux ?' },
      { en: 'Where do feedback mechanisms between schools, councils and the Ministry fail to inform corrective action?', fr: 'Où les retours d’information entre écoles, communes et ministère ne débouchent-ils pas sur des corrections ?' },
      { en: 'Is there a case for a dedicated national policy or strategic framework focused specifically on foundational learning, and how might this improve coherence and accountability?', fr: 'Faut-il une politique nationale ou un cadre stratégique propre à l’apprentissage fondamental, et comment améliorerait-il la cohérence et la redevabilité ?' },
    ],
  },
  {
    icon: 'teaching',
    name: { en: 'Pedagogy and teacher practice', fr: 'Pédagogie et pratiques enseignantes' },
    northwest: 'partial',
    centre: 'weak',
    questions: [
      { en: 'Which classroom practices are most consistently associated with improved foundational literacy and numeracy outcomes?', fr: 'Quelles pratiques de classe sont le plus régulièrement associées à de meilleurs acquis en littératie et en numératie ?' },
      { en: 'To what extent do current teacher training and supervision approaches influence classroom instruction and learner progress?', fr: 'Dans quelle mesure la formation et l’encadrement actuels des enseignants influencent-ils l’enseignement et les progrès des élèves ?' },
    ],
  },
  {
    icon: 'inclusion',
    name: { en: 'Inclusion, equity and social and emotional learning', fr: 'Inclusion, équité et apprentissage socio-émotionnel' },
    northwest: 'weak',
    centre: 'weak',
    questions: [
      { en: 'Which inclusive education approaches are effective for learners with disabilities and other vulnerable groups?', fr: 'Quelles approches inclusives sont efficaces pour les élèves en situation de handicap et les autres groupes vulnérables ?' },
      { en: 'Why do inclusive education policies encounter persistent implementation challenges at the school level?', fr: 'Pourquoi les politiques d’éducation inclusive peinent-elles à être appliquées dans les écoles ?' },
      { en: 'How do social and emotional learning competencies influence foundational learning outcomes, and how are these competencies currently supported within classrooms?', fr: 'Comment les compétences socio-émotionnelles influencent-elles les acquis fondamentaux, et comment sont-elles soutenues en classe ?' },
    ],
  },
  {
    icon: 'community',
    name: { en: 'Parents, communities and learner behaviour', fr: 'Parents, communautés et comportement des élèves' },
    northwest: 'partial',
    centre: 'partial',
    questions: [
      { en: 'How does parental and community engagement shape early grade learning outcomes?', fr: 'Comment l’engagement des parents et des communautés façonne-t-il les acquis des premières années ?' },
      { en: 'What role do learner motivation and attitudes toward schooling play in learning trajectories?', fr: 'Quel rôle jouent la motivation des élèves et leur rapport à l’école dans leur parcours ?' },
      { en: 'How does the age of school entry affect foundational learning progression?', fr: 'Comment l’âge d’entrée à l’école influe-t-il sur la progression des acquis fondamentaux ?' },
    ],
  },
  {
    icon: 'finance',
    name: { en: 'Financing, decentralisation and resources', fr: 'Financement, décentralisation et ressources' },
    northwest: 'weak',
    centre: 'weak',
    questions: [
      { en: 'How do education investments translate into learning-supportive conditions at the school level?', fr: 'Comment les investissements dans l’éducation se traduisent-ils en conditions propices à l’apprentissage dans les écoles ?' },
      { en: 'How do financing arrangements between the State and local councils affect the quality and equity of foundational learning provision?', fr: 'Comment le financement partagé entre l’État et les communes influe-t-il sur la qualité et l’équité de l’offre ?' },
      { en: 'What accountability mechanisms exist to ensure that decentralised education spending supports learning outcomes rather than administrative compliance alone?', fr: 'Quels mécanismes garantissent que les dépenses décentralisées servent les acquis des élèves et pas seulement la conformité administrative ?' },
    ],
  },
  {
    icon: 'technology',
    name: { en: 'Technology and education data systems', fr: 'Technologie et systèmes de données éducatives' },
    northwest: 'partial',
    centre: 'weak',
    questions: [
      { en: 'How can existing education information systems better support learning-focused decision-making?', fr: 'Comment les systèmes d’information existants peuvent-ils mieux éclairer les décisions centrées sur l’apprentissage ?' },
      { en: 'Which digital tools are relevant, credible and appropriate for improving data timeliness, analysis and feedback at different system levels?', fr: 'Quels outils numériques sont pertinents, crédibles et adaptés pour améliorer la rapidité, l’analyse et le retour des données ?' },
    ],
  },
]
