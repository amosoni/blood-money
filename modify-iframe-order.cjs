// Move Game Play Section to top (right after Breadcrumb) for all game detail pages
// Usage: node modify-iframe-order.js

const fs = require('fs');
const path = require('path');

const exclude = new Set([
  'index.html',
  'games.html',
  'game-template.html',
  'blood-money-games-online.html',
  'about.html',
  'contact.html',
  'privacy-policy.html',
  'terms-of-service.html'
]);

function isGamePage(file) {
  return file.endsWith('.html') && !exclude.has(file);
}

function processFile(file) {
  const p = path.resolve(file);
  let s = fs.readFileSync(p, 'utf8');

  const playRe = /<!--\s*Game Play Section[\s\S]*?<\/section>\s*/m;
  const playMatch = s.match(playRe);
  if (!playMatch) {
    console.log('Skip (no play section):', file);
    return false;
  }

  const breadcrumbRe = /<!--\s*Breadcrumb\s*-->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*/m;
  const breadMatch = s.match(breadcrumbRe);
  if (!breadMatch) {
    console.log('Skip (no breadcrumb):', file);
    return false;
  }

  const playIdx = playMatch.index ?? -1;
  const breadEndIdx = (breadMatch.index ?? 0) + breadMatch[0].length;
  if (playIdx !== -1 && playIdx < breadEndIdx) {
    console.log('Skip (already on top):', file);
    return false;
  }

  const playHtml = playMatch[0];
  s = s.replace(playRe, '');
  s = s.slice(0, breadEndIdx) + '\n\n    <!-- Game Play Section (auto-moved to top) -->\n' + playHtml + s.slice(breadEndIdx);

  fs.writeFileSync(p, s);
  console.log('Moved:', file);
  return true;
}

(function main(){
  const files = fs.readdirSync('.').filter(isGamePage);
  let moved = 0;
  files.forEach(f => { if (processFile(f)) moved++; });
  console.log(`\nDone. Moved ${moved} file(s).`);
})();
