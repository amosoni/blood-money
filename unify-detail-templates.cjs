// Unify all game detail pages to match the structure of the-freak-circus.html
// Usage: node unify-detail-templates.cjs

const fs = require('fs');

function read(file) { return fs.readFileSync(file, 'utf8'); }
function write(file, s) { fs.writeFileSync(file, s); }

function normalize(s){ return s.toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-'); }

function parseMappings(mapFile){
  const lines = fs.readFileSync(mapFile,'utf8').split(/\r?\n/);
  const map = new Map();
  for (const line of lines){
    const m = line.match(/^(\d+\.|[A-Za-z0-9_\-]+\.)?\s*([^:：]+)\s*[:：]\s*(.+)$/);
    if(!m) continue;
    let url = m[3].trim();
    if (url.startsWith('<iframe')){
      const mm = url.match(/src=['"]([^'"]+)['"]/); if (mm) url = mm[1];
    }
    const slug = normalize(m[2].trim());
    map.set(slug, url);
  }
  return map;
}

function extractBetween(s, startIdx) {
  const openIdx = s.indexOf('<section', startIdx);
  if (openIdx === -1) return null;
  const closeIdx = s.indexOf('</section>', openIdx);
  if (closeIdx === -1) return null;
  return s.slice(openIdx, closeIdx + '</section>'.length);
}

// Match a comment that contains the keyword (not exact equality)
function extractByCommentContains(s, keyword){
  const re = new RegExp(`<!--\\s*${keyword.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\$&')}[\\s\\S]*?-->`,'i');
  const m = s.match(re);
  if (!m) return null;
  return extractBetween(s, m.index + m[0].length);
}

const template = read('the-freak-circus.html');
const playT = extractByCommentContains(template, 'Game Play Section');
const heroT = extractByCommentContains(template, 'Game Hero Section');
const detailsT = extractByCommentContains(template, 'Game Details Section');
const featuresT = extractByCommentContains(template, 'Game Features Section');
const faqT = extractByCommentContains(template, 'FAQ Section');
const relatedT = extractByCommentContains(template, 'Related Games Section');

if(!playT||!heroT||!detailsT||!featuresT||!faqT||!relatedT){
  console.error('Template extraction failed.');
  process.exit(1);
}

const exclude = new Set(['index.html','games.html','about.html','contact.html','privacy-policy.html','terms-of-service.html','blood-money-games-online.html','the-freak-circus.html']);
const files = fs.readdirSync('.').filter(f=>f.endsWith('.html') && !exclude.has(f));

const map = fs.existsSync('Horror-Games.txt') ? parseMappings('Horror-Games.txt') : new Map();

function currentIframeSrc(s){
  const tagWithId = s.match(/<iframe[^>]*id=["']gameFrame["'][^>]*>/i);
  if (tagWithId){
    const m = tagWithId[0].match(/src=["']([^"']+)["']/i);
    if (m) return m[1];
  }
  const m2 = s.match(/<iframe[^>]*src=["']([^"']+)["'][^>]*>/i);
  return m2 ? m2[1] : null;
}

function injectAfterBreadcrumbOrNav(s, block){
  const bread = s.match(/<!--\s*Breadcrumb\s*-->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/m);
  const nav = s.match(/<\/nav>\s*/i);
  const body = s.match(/<body[^>]*>/i);
  let idx = -1;
  if (bread) idx = (bread.index||0) + bread[0].length;
  else if (nav) idx = (nav.index||0) + nav[0].length;
  else if (body) idx = (body.index||0) + body[0].length;
  if (idx < 0) return s;
  return s.slice(0,idx) + '\n' + block + '\n' + s.slice(idx);
}

function replaceSectionByComment(s, commentKeyword, block){
  const re = new RegExp(`<!--\\s*${commentKeyword.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\$&')}[\\s\\S]*?-->[\\s\\S]*?<\\/section>`,'i');
  if (re.test(s)) return s.replace(re, `<!-- ${commentKeyword} -->\n${block}`);
  return injectAfterBreadcrumbOrNav(s, `<!-- ${commentKeyword} -->\n${block}`);
}

let updated = 0;
for (const file of files){
  let s = read(file);
  const base = file.replace(/\.html$/,'').toLowerCase();
  let src = currentIframeSrc(s);
  if (!src){
    const slug = normalize(base);
    src = map.get(slug) || null;
  }
  let playBlock = playT;
  if (src) playBlock = playBlock.replace(/src=\"[^\"]+\"/, `src="${src}"`);

  s = replaceSectionByComment(s, 'Game Play Section', playBlock);
  s = replaceSectionByComment(s, 'Game Hero Section', heroT);
  s = replaceSectionByComment(s, 'Game Details Section', detailsT);
  s = replaceSectionByComment(s, 'Game Features Section', featuresT);
  s = replaceSectionByComment(s, 'FAQ Section', faqT);
  s = replaceSectionByComment(s, 'Related Games Section', relatedT);

  const allPlays = s.match(new RegExp('<!--\\s*Game Play Section[\\s\\S]*?<\\/section>','gi')) || [];
  if (allPlays.length > 1){
    let keepOnce = true;
    s = s.replace(new RegExp('<!--\\s*Game Play Section[\\s\\S]*?<\\/section>','gi'), m=>{
      if (keepOnce){ keepOnce=false; return m; }
      return '';
    });
  }

  write(file, s);
  updated++;
  console.log('Standardized:', file);
}

console.log(`\nDone. Updated ${updated} file(s).`);
