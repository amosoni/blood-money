// Inject missing Game Play Section based on mappings in Horror-Games.txt
// Usage: node inject-missing-iframe.cjs

const fs = require('fs');
const path = require('path');

const mapFile = 'Horror-Games.txt';

function parseLines() {
  return fs.readFileSync(mapFile, 'utf8').split(/\r?\n/);
}

function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, ' ').trim();
}

function parseMappings(lines) {
  const mappings = new Map();
  for (const line of lines) {
    const m = line.match(/^(\d+\.|[A-Za-z0-9_\-]+\.)?\s*([^:：]+)\s*[:：]\s*(.+)$/);
    if (!m) continue;
    const name = m[2].trim();
    let url = m[3].trim();
    if (url.startsWith("<iframe")) {
      const sm = url.match(/src=['"]([^'"]+)['"]/);
      if (sm) url = sm[1];
    }
    const slug = normalize(name).replace(/\s+/g, '-');
    mappings.set(slug, url);
  }
  return mappings;
}

const aliasMap = new Map([
  ['fnaf-pizzeria-simulator', 'freddy-fazbears-pizzeria-simulator'],
  ['ghostscape', 'ghostscape'],
  ['new-testament', 'new-testament'],
  ['fnaf-shooter', 'fnaf-shooter'],
]);

function getUrlForFile(fileBase, mappings, lines) {
  // exact slug match
  if (mappings.has(fileBase)) return mappings.get(fileBase);
  // alias match
  if (aliasMap.has(fileBase)) {
    const alias = aliasMap.get(fileBase);
    if (mappings.has(alias)) return mappings.get(alias);
  }
  // fuzzy contains: all tokens present OR high overlap
  const tokens = fileBase.split('-').filter(Boolean);
  const normLines = lines.map(l => normalize(l));
  for (const l of normLines) {
    const hit = tokens.filter(t => l.includes(t)).length;
    if (hit >= Math.max(1, Math.ceil(tokens.length * 0.6))) {
      const urlMatch = l.match(/https?:[^\s]+/);
      if (urlMatch) return urlMatch[0];
    }
  }
  return null;
}

function findHtmlFiles() {
  return fs.readdirSync('.').filter(f => f.endsWith('.html'));
}

function ensurePlaySection(file, url) {
  let s = fs.readFileSync(file, 'utf8');
  const hasPlay = /<!--\s*Game Play Section[\s\S]*?<\/section>/.test(s);
  if (hasPlay) return false;

  // Preferred: after breadcrumb
  const breadcrumbRe = /<!--\s*Breadcrumb\s*-->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*/m;
  const navRe = /<\/nav>\s*/i;
  const bodyRe = /<body[^>]*>/i;
  let insertAt = -1;
  const breadMatch = s.match(breadcrumbRe);
  if (breadMatch) {
    insertAt = (breadMatch.index ?? 0) + breadMatch[0].length;
  } else {
    const navMatch = s.match(navRe);
    if (navMatch) insertAt = (navMatch.index ?? 0) + navMatch[0].length;
    else {
      const bodyMatch = s.match(bodyRe);
      if (bodyMatch) insertAt = (bodyMatch.index ?? 0) + bodyMatch[0].length;
    }
  }
  if (insertAt < 0) return false;

  const iframeHtml = `

    <!-- Game Play Section (auto-injected) -->
    <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="section-title text-3xl font-bold text-center mb-10 text-apple-gray-900">
                Play Online
            </h2>
            <div class="bg-gray-900 rounded-2xl p-4">
                <div class="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <iframe id="gameFrame" src="${url}" class="w-full h-full game-iframe" frameborder="0" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    </section>\n`;

  s = s.slice(0, insertAt) + iframeHtml + s.slice(insertAt);
  fs.writeFileSync(file, s);
  console.log('Injected:', file, '->', url);
  return true;
}

(function main() {
  const lines = parseLines();
  const mappings = parseMappings(lines);
  const files = findHtmlFiles();
  let count = 0;
  for (const file of files) {
    const base = file.replace(/\.html$/, '').toLowerCase();
    const url = getUrlForFile(base, mappings, lines);
    if (!url) continue;
    if (ensurePlaySection(file, url)) count++;
  }
  console.log(`\nDone. Injected ${count} file(s).`);
})();
