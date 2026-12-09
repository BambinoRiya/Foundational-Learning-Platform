/**
 * Turns an EPPI-Mapper HTML export into the copy served at /egm/index.html.
 *
 *   node scripts/prepare-egm.mjs "../Resources for the website/11-28-2026-12-0.html"
 *
 * The studies, categories and counts are left exactly as exported. Scripts load
 * from this site instead of a CDN, the map no longer grabs keyboard focus or
 * opens its credits when it loads inside a page, the colours and type match the
 * site (public/egm/theme.css), and public/egm/bridge.js shows full headings,
 * French labels, and lets the surrounding page apply a filter.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const source = process.argv[2]
if (!source) {
  console.error('Usage: node scripts/prepare-egm.mjs <eppi-mapper-export.html>')
  process.exit(1)
}

let html = readFileSync(source, 'utf8')

const replaceOnce = (from, to, label) => {
  if (!html.includes(from)) throw new Error(`Could not find: ${label}. Has the EPPI-Mapper export format changed?`)
  html = html.replace(from, () => to)
}

replaceOnce('https://unpkg.com/tabbable/dist/index.umd.js', '/egm/vendor/tabbable.js', 'tabbable script')
replaceOnce('https://unpkg.com/focus-trap/dist/focus-trap.umd.js', '/egm/vendor/focus-trap.js', 'focus-trap script')
replaceOnce('https://unpkg.com/@popperjs/core@2', '/egm/vendor/popper.js', 'popper script')
replaceOnce('https://unpkg.com/tippy.js@6', '/egm/vendor/tippy.js', 'tippy script')

replaceOnce('const aboutPopup = true;', 'const aboutPopup = false;', 'credits popup flag')
replaceOnce('$(".menu").focus();', 'if (window.top === window) $(".menu").focus();', 'menu focus')
replaceOnce('firstInput.focus();', 'if (window.top === window) firstInput.focus();', 'first input focus')

replaceOnce(
  '// Show the loader.',
  `window.egm = {
    filter: function (ids) {
      $('.filter-wrapper ul > li').each(function () { updateFilterNodeCheckedState($(this), 'unchecked'); });
      ids.forEach(function (id) {
        var $item = $('.filter-wrapper li[data-id="' + id + '"]');
        if (!$item.length) return;
        updateFilterNodeCheckedState($item, 'checked');
        filters.forEach(function (group) {
          if (group.children.some(function (child) { return child.id === id; })) group.checked = true;
        });
      });
      updateReferenceCounts();
      updateTableDataView();
      UpdateRecordCount();
    }
  };
  window.dispatchEvent(new Event('egm-ready'));

  // Show the loader.`,
  'initialisation block',
)

// Site colours for the two kinds of bubble, and one heading that lost its last letter.
const replaceAll = (from, to, label) => {
  if (!html.includes(from)) throw new Error(`Could not find: ${label}. Has the EPPI-Mapper export format changed?`)
  html = html.replaceAll(from, to)
}
replaceAll('"color":"#010C02"', '"color":"#1a3a94"', 'first bubble colour')
replaceAll('"color":"#CC40C5"', '"color":"#c8371f"', 'second bubble colour')
replaceAll('Parental & Community Engagemen"', 'Parental & Community Engagement"', 'engagement heading')

replaceOnce('</head>', '  <link rel="stylesheet" href="/egm/theme.css">\n  <script src="/egm/bridge.js"></script>\n</head>', 'head')

writeFileSync(new URL('../public/egm/index.html', import.meta.url), html)
console.log('Wrote public/egm/index.html')
