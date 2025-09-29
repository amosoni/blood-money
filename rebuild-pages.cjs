// Rebuild all game detail pages using the-freak-circus template by parsing generate-pages.js
// Usage: node rebuild-pages.cjs

const fs = require('fs');
const path = require('path');

const KEEP_FILE = 'the-freak-circus.html';
const SOURCE_FILE = 'generate-pages.js';

function extractGamesAndTemplate() {
  const src = fs.readFileSync(SOURCE_FILE, 'utf8');
  // Extract gamesData object literal
  const gamesMatch = src.match(/const\s+gamesData\s*=\s*(\{[\s\S]*?\n\});/);
  if (!gamesMatch) throw new Error('gamesData not found in generate-pages.js');
  const gamesObjLiteral = gamesMatch[1];
  // eslint-disable-next-line no-eval
  const gamesData = eval('(' + gamesObjLiteral + ')');

  // Extract template string
  const tplMatch = src.match(/const\s+gamePageTemplate\s*=\s*`([\s\S]*?)`;/);
  if (!tplMatch) throw new Error('gamePageTemplate not found in generate-pages.js');
  const template = tplMatch[1];
  return { gamesData, template };
}

function renderPage(template, slug, game) {
  let page = template;
  page = page.replace(/GAME_NAME/g, game.name)
             .replace(/GAME_DESCRIPTION/g, game.description)
             .replace(/GAME_CATEGORY/g, game.category)
             .replace(/GAME_URL/g, game.url)
             .replace(/GAME_IMAGE/g, game.image)
             .replace(/GAME_SLUG/g, slug);
  // tags
  let tags = '';
  (game.tags || []).forEach(tag => {
    const cls = tag === 'HOT' ? 'bg-orange-500' : 'bg-blue-500';
    tags += `<span class="${cls} text-white px-3 py-1 rounded-full text-sm font-medium">${tag}</span>`;
  });
  page = page.replace(/GAME_TAGS/g, tags);
  return page;
}

(function main(){
  const { gamesData, template } = extractGamesAndTemplate();
  const slugs = Object.keys(gamesData);
  let written = 0;
  for (const slug of slugs) {
    const outFile = `${slug}.html`;
    if (outFile === KEEP_FILE) {
      console.log('Keep template as-is:', outFile);
      continue;
    }
    const page = renderPage(template, slug, gamesData[slug]);
    fs.writeFileSync(path.resolve(outFile), page, 'utf8');
    console.log('Wrote:', outFile);
    written++;
  }
  console.log(`\nDone. Rebuilt ${written} pages (kept ${KEEP_FILE}).`);
})();
