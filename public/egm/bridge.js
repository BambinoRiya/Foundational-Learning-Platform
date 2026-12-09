/* Runs inside the map: full headings, French labels, and no second title when embedded. */
(function () {
  var root = document.documentElement
  var french = new URLSearchParams(location.search).get('lang') === 'fr'
  if (window.top !== window) root.classList.add('embedded')
  if (french) root.lang = 'fr'

  var words = {
    'Evidence Gap Map on Foundational Learning in Cameroon Version 2': 'Carte des données probantes sur l’apprentissage fondamental au Cameroun, version 2',
    'Outcomes (Column)': 'Résultats',
    'Intervention (row)': 'Interventions',
    'Literacy Skills (Reading & Writing)': 'Littératie (lecture et écriture)',
    'Numeracy Skills': 'Numératie',
    'Socio-Emotional & Behavioral Outcomes': 'Compétences sociales, émotions et conduite',
    'Teacher Knowledge & Instructional Practices': 'Savoirs et pratiques des enseignants',
    'Parental & Community Engagement': 'Engagement des parents et de la communauté',
    'Equity & Inclusion': 'Équité et inclusion',
    'System-Level Outcomes & Policy outcomes': 'Système et politiques éducatives',
    'Engagement and classroom participation': 'Participation en classe',
    'Enrollment, attendance and retention': 'Inscription, assiduité et rétention',
    others: 'Autres',
    Others: 'Autres',
    'Teachers Professional Development': 'Formation des enseignants',
    'Structured Pedagogy and Teaching at The right Level': 'Pédagogie structurée et enseignement au bon niveau',
    'Language of Instruction and multilingual education': 'Langue d’enseignement et éducation multilingue',
    'Remedial and accelerated learning programs': 'Remédiation et apprentissage accéléré',
    'Technology enabled learning': 'Apprentissage par la technologie',
    'Parental engagement and community involvement': 'Implication des parents et de la communauté',
    'Early Childhood intervention': 'Petite enfance',
    'School feeding and health interventions': 'Cantines scolaires et santé',
    'Built environment': 'Environnement matériel',
    'Policy and system level interventions': 'Politiques et système éducatif',
    'Social and Emotional Learning Intervention': 'Apprentissage socio-émotionnel',
    'Behavioral interventions': 'Interventions comportementales',
    Filters: 'Filtres',
    'Hide Headers': 'Masquer les titres',
    'Show Headers': 'Afficher les titres',
    Fullscreen: 'Plein écran',
    'Exit Fullscreen': 'Quitter le plein écran',
    About: 'À propos',
    'View Records': 'Voir les études',
    Accessibility: 'Accessibilité',
    close: 'fermer',
    update: 'appliquer',
    'Filter mode': 'Mode de filtrage',
    Default: 'Par défaut',
    '(OR within sections, AND across sections)': '(OU dans une section, ET entre les sections)',
    And: 'Et',
    Or: 'Ou',
    'Clear Filter': 'Effacer les filtres',
    'Gender of the first author': 'Genre du premier auteur',
    Male: 'Homme',
    Female: 'Femme',
    Language: 'Langue',
    French: 'Français',
    English: 'Anglais',
    'Study type': 'Type d’étude',
    'Systematic review and meta analysis': 'Revue systématique et méta-analyse',
    'Experimental and quasi-experimental': 'Expérimentale et quasi expérimentale',
    'longitudinal or cohort studies': 'Études longitudinales ou de cohorte',
    'Behavioral or cross-sectional studies': 'Études comportementales ou transversales',
    'Case studies': 'Études de cas',
    'Expert Opinions': 'Avis d’experts',
    'qualitative studies': 'Études qualitatives',
    'Source of Study': 'Source de l’étude',
    'Indexed Journals': 'Revues indexées',
    'Local Journal': 'Revue locale',
    'University Library': 'Bibliothèque universitaire',
    'CSOs repositories': 'Fonds des OSC',
    'Focus of the study': 'Sujet de l’étude',
    Literacy: 'Littératie',
    Numeracy: 'Numératie',
    'Literacy and Numeracy': 'Littératie et numératie',
    'Social and Emotional Learning': 'Apprentissage socio-émotionnel',
  }

  var translate = function (parts) {
    parts.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (part) {
        var walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT)
        var node
        while ((node = walker.nextNode())) {
          var text = node.textContent.trim()
          if (words[text]) node.textContent = node.textContent.replace(text, words[text])
        }
      })
    })
  }

  // The list of studies is rebuilt on every click, so its wording is set each time.
  var say = function (en, fr) {
    return french ? fr : en
  }
  var tidyReader = function (reader) {
    var count = reader.querySelector('.title span')
    var found = count && count.textContent.match(/^(\d+) Records?$/)
    if (found) count.textContent = found[1] + ' ' + (found[1] === '1' ? say('study', 'étude') : say('studies', 'études'))
    if (count && count.textContent === 'About This Map') count.textContent = say('About this map', 'À propos de cette carte')

    var close = reader.querySelector('.close')
    if (close) close.setAttribute('aria-label', say('Close', 'Fermer'))
    var search = reader.querySelector('#searchFilter')
    if (search) {
      search.removeAttribute('aria-hidden')
      search.placeholder = say('Search these studies', 'Chercher ici')
      search.setAttribute('aria-label', say('Search these studies', 'Chercher dans ces études'))
    }
    var scope = reader.querySelector('#filter-options')
    if (scope) scope.setAttribute('aria-label', say('Search in', 'Chercher dans'))

    reader.querySelectorAll('ol.refs a').forEach(function (link, i) {
      var label = i ? 'DOI' : say('Read the full article', 'Lire l’article complet')
      if (link.textContent !== label) link.textContent = label
      link.rel = 'noopener'
    })
    reader.querySelectorAll('.auth, .meta-data-item.Authors span').forEach(function (author) {
      var name = author.textContent.replace(/[;\s]+$/, '')
      if (name !== author.textContent) author.textContent = name
    })
    var words = {
      Download: say('Download', 'Télécharger'),
      'Download Listed References': say('References (RIS)', 'Références (RIS)'),
      'Download as CSV': say('Table (CSV)', 'Tableau (CSV)'),
      'Download Coding Report': say('Coding report', 'Rapport de codage'),
      'Clear Filters': say('Clear filters', 'Effacer les filtres'),
      'Sort by:': say('Sort by', 'Trier par'),
      All: say('Everywhere', 'Partout'),
      Title: say('Title', 'Titre'),
      Abstract: say('Abstract', 'Résumé'),
      Author: say('Author', 'Auteur'),
      Authors: say('Authors', 'Auteurs'),
      Date: 'Date',
      Year: say('Year', 'Année'),
      Journal: say('Journal', 'Revue'),
      'Created by': say('Created by', 'Réalisée par'),
    }
    reader.querySelectorAll('.btn, .dropdown a, label, option, .content > .read').forEach(function (part) {
      var walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT)
      var node
      while ((node = walker.nextNode())) {
        var text = node.textContent.trim()
        if (words[text] && words[text] !== text) node.textContent = words[text]
      }
    })
    translate(['.reader-filter'])
  }

  window.addEventListener('egm-ready', function () {
    // The export shortens long headings. There is room for all of them here.
    document.querySelectorAll('.side-head th span[title], .top-head th span[title]').forEach(function (span) {
      if (span.title) span.textContent = span.title
    })
    if (!french) words = { 'Outcomes (Column)': 'Outcomes', 'Intervention (row)': 'Interventions', 'View Records': 'View studies' }
    translate(['.menu', '.header-title', '.top-head', '.side-head', '.settings', '.legend'])

    var reader = document.getElementById('reader')
    var watch = new MutationObserver(function () {
      watch.disconnect()
      tidyReader(reader)
      watch.observe(reader, { childList: true, subtree: true })
    })
    watch.observe(reader, { childList: true, subtree: true })

    var table = document.querySelector('.top-head table')
    table.style.height = 'auto'
    document.fonts.ready.then(function () {
      window.dispatchEvent(new Event('resize'))
    })
  })
})()
