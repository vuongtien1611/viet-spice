/*
 * VIETSPICES – sinh website tĩnh 5 ngôn ngữ.
 *
 *   node i18n/build.mjs          sinh toàn bộ trang
 *   node i18n/build.mjs --check  chỉ kiểm tra bản dịch, không ghi file
 *
 * Nguồn : i18n/pages/**   (HTML tiếng Việt – sửa nội dung tại đây)
 *         i18n/locales/** (bản dịch: "câu tiếng Việt": [en, zh, ko, ja])
 * Đích  : /  (English), /vi/, /zh/, /ko/, /ja/, sitemap.xml, robots.txt, 404.html
 *
 * Không sửa trực tiếp các file index.html ở thư mục đích: lần build sau sẽ ghi đè.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const posix = path.posix;
const CHECK_ONLY = process.argv.includes('--check');

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const config = readJson(path.join(HERE, 'config.json'));
const SITE = config.siteUrl.replace(/\/$/, '');
const LANGS = config.languages;
const TRANSLATED = ['en', 'zh', 'ko', 'ja']; // thứ tự cột trong locales/*.json
const KEEP = new Set(config.keep);

/* ---------- Bản dịch ---------- */
const dict = new Map();
const problems = [];
const localeDir = path.join(HERE, 'locales');
for (const name of fs.readdirSync(localeDir).filter((f) => f.endsWith('.json') && f !== 'scripts.json').sort()) {
  for (const [source, values] of Object.entries(readJson(path.join(localeDir, name)))) {
    if (!Array.isArray(values) || values.length !== 4 || values.some((v) => !v)) {
      problems.push(`${name}: "${source}" cần đủ 4 bản dịch [en, zh, ko, ja]`);
      continue;
    }
    const previous = dict.get(source);
    if (previous && JSON.stringify(previous) !== JSON.stringify(values)) {
      problems.push(`${name}: "${source}" được khai báo hai lần với nội dung khác nhau`);
    }
    dict.set(source, values);
  }
}
const scripts = readJson(path.join(localeDir, 'scripts.json'));
const SCRIPT_ORDER = ['en', 'vi', 'zh', 'ko', 'ja'];
const pick = (group, lang) => Object.fromEntries(
  Object.entries(scripts[group]).map(([key, values]) => [key, values[SCRIPT_ORDER.indexOf(lang)]]),
);

const used = new Set();
const missing = new Map();

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const encodeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encodeAttr = (s) => encodeText(s).replace(/"/g, '&quot;');
const normalize = (s) => s.replace(/[ \t\r\n]+/g, ' ').trim();

// context: cùng một câu tiếng Việt nhưng cần dịch khác – khai báo khóa "câu::ngữ cảnh"
// và đặt data-i18n-context="ngữ cảnh" trên thẻ chứa câu đó.
function translate(source, lang, page, context) {
  let key = normalize(source);
  if (!key || !/\p{L}/u.test(key) || KEEP.has(key)) return null;
  if (lang === 'vi') return config.viOverrides[key] ?? null;
  if (context) key = `${key}::${context}`;
  const values = dict.get(key);
  if (!values) {
    if (!missing.has(key)) missing.set(key, page);
    return null;
  }
  used.add(key);
  return values[TRANSLATED.indexOf(lang)];
}

/* ---------- Trang nguồn ---------- */
const pagesDir = path.join(HERE, 'pages');
const PAGES = fs.readdirSync(pagesDir, { recursive: true })
  .map((f) => f.split(path.sep).join('/'))
  .filter((f) => f.endsWith('index.html'))
  .sort();
const PAGE_SET = new Set(PAGES);

const route = (page) => page.replace(/index\.html$/, ''); // "san-pham/que/"
const inDir = (lang, file) => (lang.dir ? `${lang.dir}/${file}` : file);
const pageUrl = (page, lang) => `${SITE}/${inDir(lang, route(page))}`;
const relative = (fromFile, to) => {
  const rel = posix.relative(posix.dirname(fromFile), to) || '.';
  return rel.startsWith('.') ? rel : `./${rel}`;
};

/* ---------- Đường dẫn ---------- */
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i;
function rewriteUrl(url, page, lang, absolute) {
  if (!url || EXTERNAL.test(url)) return url;
  const [, file, suffix] = url.match(/^([^?#]*)(.*)$/);
  const target = posix.join(posix.dirname(page), file);
  const isPage = PAGE_SET.has(target);
  if (absolute) return `/${isPage ? inDir(lang, target) : target}${suffix}`;
  // Liên kết giữa các trang giữ nguyên (ở lại trong cùng ngôn ngữ); tài nguyên dùng chung trỏ ngược về gốc.
  if (isPage || !lang.dir) return url;
  let rel = relative(inDir(lang, page), target);
  if (file.endsWith('/') && !rel.endsWith('/')) rel += '/';
  return rel + suffix;
}
const rewriteSrcset = (value, page, lang, absolute) => value.split(',').map((part) => {
  const [url, ...size] = part.trim().split(/\s+/);
  return [rewriteUrl(url, page, lang, absolute), ...size].join(' ');
}).join(', ');
const siteAsset = (url, page) => (EXTERNAL.test(url) ? url : `${SITE}/${posix.join(posix.dirname(page), url)}`);

/* ---------- Dữ liệu có cấu trúc (JSON-LD) ---------- */
const LD_TEXT = new Set(['name', 'headline', 'description', 'category', 'areaServed', 'knowsAbout']);
function localizeLd(value, key, page, lang) {
  if (Array.isArray(value)) return value.map((v) => localizeLd(v, key, page, lang));
  if (value && typeof value === 'object') {
    const out = Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localizeLd(v, k, page, lang)]));
    if (out['@type'] === 'BlogPosting') out.inLanguage = lang.htmlLang;
    return out;
  }
  if (typeof value !== 'string') return value;
  if (value === SITE || value.startsWith(`${SITE}/`)) {
    const target = posix.join(value.slice(SITE.length + 1), 'index.html').replace(/^\//, '');
    return PAGE_SET.has(target) ? pageUrl(target, lang) : value;
  }
  if (key === 'image' || key === 'logo') return siteAsset(value, page);
  if (key === 'datePublished') return value.replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1');
  if (LD_TEXT.has(key)) return translate(value, lang.code, page) ?? value;
  return value;
}

function formatDate(text, lang) {
  const m = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m || lang.code === 'vi') return null;
  return new Intl.DateTimeFormat(lang.dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])));
}

/* ---------- Biến đổi nội dung trang ---------- */
const TOKEN = /<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<![^>]*>|<\/?[a-zA-Z][^\s/>]*(?:\s+[^\s"'=<>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>|[^<]+|</g;
const TEXT_ATTRS = new Set(['alt', 'aria-label', 'placeholder', 'title', 'data-name', 'data-keywords']);
const URL_ATTRS = new Set(['href', 'src', 'data-base', 'data-base44-image-src', 'poster']);
const SET_ATTRS = new Set(['srcset', 'imagesrcset']);
const TEXT_META = /\s(?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"/;

function transform(html, page, lang, absolute = false) {
  let context = null; // data-i18n-context của thẻ ngay trước đoạn chữ
  return html.replace(TOKEN, (token) => {
    if (/^<script\b[^>]*application\/ld\+json/.test(token)) {
      const [, open, body] = token.match(/^(<script[^>]*>)([\s\S]*)<\/script>$/);
      const data = localizeLd(JSON.parse(body), '', page, lang);
      return `${open}${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
    }
    if (token.startsWith('<!') || /^<(script|style)\b/.test(token)) {
      // chỉ sửa đường dẫn src của thẻ <script src>
      return token.replace(/^(<script\b[^>]*?\ssrc=")([^"]*)(")/, (_, a, url, b) => a + rewriteUrl(url, page, lang, absolute) + b);
    }
    if (token.startsWith('<')) {
      context = token.match(/\sdata-i18n-context="([^"]*)"/)?.[1] ?? null;
      if (token === '<' || token.startsWith('</')) return token;
      const isImageMeta = /\sproperty="og:image"/.test(token);
      const isTextMeta = TEXT_META.test(token);
      return token.replace(/(\s)([^\s"'=<>/]+)="([^"]*)"/g, (whole, space, name, value) => {
        let next = value;
        if (name === 'content' && isImageMeta) next = siteAsset(value, page);
        else if (TEXT_ATTRS.has(name) || (name === 'content' && isTextMeta)) {
          const t = translate(decode(value), lang.code, page);
          if (t !== null) next = encodeAttr(t);
        } else if (URL_ATTRS.has(name)) next = rewriteUrl(value, page, lang, absolute);
        else if (SET_ATTRS.has(name)) next = rewriteSrcset(value, page, lang, absolute);
        return `${space}${name}="${next}"`;
      });
    }
    const text = decode(token);
    const trimmed = normalize(text);
    const t = formatDate(trimmed, lang) ?? translate(text, lang.code, page, context);
    if (t === null) return token;
    const [, before] = token.match(/^(\s*)/);
    const [, after] = token.match(/(\s*)$/);
    return before + encodeText(t) + after;
  });
}

/* ---------- Bộ chọn ngôn ngữ: liên kết thật tới đúng trang đang xem ---------- */
const FLAG_EN = '<svg viewBox="0 0 24 17" aria-hidden="true"><rect width="24" height="17" fill="#012169"/><path d="m0 0 24 17M24 0 0 17" stroke="#fff" stroke-width="3.4"/><path d="m0 0 24 17M24 0 0 17" stroke="#C8102E" stroke-width="1.4"/><path d="M12 0v17M0 8.5h24" stroke="#fff" stroke-width="5.4"/><path d="M12 0v17M0 8.5h24" stroke="#C8102E" stroke-width="3.2"/></svg>';
const FLAG_FILE = { vi: 'flag-vn', zh: 'flag-cn', ko: 'flag-kr', ja: 'flag-jp' };
const CHEVRON = '<svg class="vs-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';

function switcher(page, lang, targetPage, absolute) {
  const asset = (file) => (absolute ? `/${file}` : relative(inDir(lang, page), file));
  const flag = (code, lazy) => (code === 'en' ? FLAG_EN
    : `<img src="${asset(`assets/img/${FLAG_FILE[code]}.webp`)}" alt="" width="24" height="17"${lazy ? ' loading="lazy"' : ''}>`);
  const label = (s) => encodeAttr(translate(s, lang.code, page) ?? s);
  const items = LANGS.map((other) => {
    const file = inDir(other, targetPage);
    const href = absolute ? `/${file}` : relative(inDir(lang, page), file);
    const current = other.code === lang.code ? ' aria-current="true"' : '';
    return `<li><a class="vs-lang__opt" href="${href}" hreflang="${other.htmlLang}" lang="${other.htmlLang}" data-lang="${other.code}"${current}>${flag(other.code, true)}<span>${other.label}</span><small>${other.code.toUpperCase()}</small></a></li>`;
  }).join('');
  return `<div class="vs-lang">
            <button type="button" class="vs-lang__btn" aria-expanded="false" aria-label="${label('Chọn ngôn ngữ')}">${flag(lang.code)}<span>${lang.code.toUpperCase()}</span>${CHEVRON}</button>
            <div class="vs-lang__menu" hidden><ul aria-label="${label('Danh sách ngôn ngữ')}">${items}</ul></div>
          </div>`;
}

/* ---------- <head>: SEO, font, ngôn ngữ đã lưu ---------- */
function seoLinks(page, lang) {
  const self = pageUrl(page, lang);
  return [
    `<meta property="og:url" content="${self}">`,
    `<link rel="canonical" href="${self}">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l.htmlLang}" href="${pageUrl(page, l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(page, LANGS[0])}">`,
    `<meta property="og:locale" content="${lang.ogLocale}">`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}">`),
  ].map((tag) => `  ${tag}\n`).join('');
}

/*
 * Trang tiếng Anh (mặc định): nếu khách đã CHỌN ngôn ngữ khác và đi vào từ bên ngoài
 * (gõ địa chỉ, dấu trang, kết quả tìm kiếm) thì chuyển sang đúng trang ở ngôn ngữ đó.
 * Không dựa vào vị trí địa lý hay ngôn ngữ trình duyệt. Robot không có localStorage nên không bị chuyển.
 */
function restoreScript(page) {
  const up = '../'.repeat(page.split('/').length - 1) || './';
  const others = LANGS.filter((l) => l.dir).map((l) => l.code).join('|');
  return `<script>(function(){try{var l=localStorage.getItem('vsp_lang');if(!/^(${others})$/.test(l))return;var r=document.referrer;if(r&&r.indexOf(location.origin+'/')===0)return;var f=/index\\.html$/.test(location.pathname)?'index.html':'';location.replace('${up}'+l+'/${route(page)}'+f+location.search+location.hash)}catch(e){}})();</script>`;
}

const inlineJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
const runtime = (lang) => `<script>window.VSP_LANG=${inlineJson(lang.code)};window.VSP_I18N=${inlineJson(pick('js', lang.code))};</script>`;

function finishHead(html, lang) {
  let out = html.replace(/<html lang="[^"]*"/, `<html lang="${lang.htmlLang}"`);
  const font = config.fonts[lang.code];
  const extra = (font ? `  <link href="${encodeAttr(font)}" rel="stylesheet">\n` : '') + `  ${runtime(lang)}\n`;
  return out.replace('</head>', `${extra}</head>`);
}

const stripGenerated = (html) => html
  .replace(/[ \t]*<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>\n?/g, '')
  .replace(/[ \t]*<link\b[^>]*\shref="[^"]*"[^>]*\srel="(?:canonical|alternate)"[^>]*>\n?/g, '')
  .replace(/[ \t]*<meta\b[^>]*og:(?:url|locale(?::alternate)?)"[^>]*>\n?/g, '');

function buildPage(source, page, lang) {
  let html = transform(stripGenerated(source), page, lang);
  html = html.replace('<!--lang-switcher-->', () => switcher(page, lang, page, false));
  html = html.replace('</head>', () => `${seoLinks(page, lang)}</head>`);
  if (!lang.dir) html = html.replace(/<meta charset="utf-8"\s*\/?>/i, (m) => `${m}\n  ${restoreScript(page)}`);
  return finishHead(html, lang);
}

/* ---------- Trang 404 (đường dẫn tuyệt đối vì có thể được trả về ở bất kỳ độ sâu nào) ---------- */
const SHELL = 'lien-he/index.html';

function build404(source, lang, isRoot) {
  const t = pick('notFound', lang.code);
  const href = (p) => `/${inDir(lang, p)}`;
  const main = `<main id="main-content" class="vs-main"><section class="vs-404"><div class="vs-wrap">
      <p class="vs-404__code" aria-hidden="true">404</p>
      <h1>${encodeText(t.heading)}</h1>
      <p>${encodeText(t.text)}</p>
      <div class="vs-404__actions">
        <a class="vs-btn vs-btn--green" href="${href('index.html')}">${encodeText(t.home)}</a>
        <a class="vs-btn vs-btn--outline" href="${href('san-pham/index.html')}">${encodeText(t.products)}</a>
        <a class="vs-btn vs-btn--outline" href="${href('lien-he/index.html')}">${encodeText(t.contact)}</a>
      </div>
    </div></section></main>`;
  const shell = stripGenerated(source)
    .replace(/<main\b[\s\S]*<\/main>/, '<!--main-->')
    .replace(/[ \t]*<script type="application\/ld\+json"[\s\S]*?<\/script>\n?/g, '')
    .replace(/[ \t]*<meta\b[^>]*og:(?:title|description|image|type)"[^>]*>\n?/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, '<title></title>')
    .replace(/[ \t]*<meta\b[^>]*name="description"[^>]*>\n?/, '')
    .replace(/<meta\b[^>]*name="robots"[^>]*>/, '<meta content="noindex, follow" name="robots">')
    .replace(/ is-active/g, '')
    .replace(/ aria-current="page"/g, '');
  let html = transform(shell, SHELL, lang, true)
    .replace('<!--main-->', () => main)
    .replace('<!--lang-switcher-->', () => switcher(SHELL, lang, 'index.html', true))
    .replace('<title></title>', () => `<title>${encodeText(t.title)}</title>\n  <meta name="description" content="${encodeAttr(t.description)}">`);
  if (isRoot) {
    const others = LANGS.filter((l) => l.dir).map((l) => l.code).join('|');
    html = html.replace(/<meta charset="utf-8"\s*\/?>/i, (m) => `${m}\n  <script>(function(){var m=location.pathname.match(/^\\/(${others})\\//),l=m&&m[1];if(!l){try{l=localStorage.getItem('vsp_lang')}catch(e){}}if(/^(${others})$/.test(l))location.replace('/'+l+'/404.html')})();</script>`);
  }
  return finishHead(html, lang);
}

/* ---------- Chạy ---------- */
const output = new Map();
for (const page of PAGES) {
  const source = fs.readFileSync(path.join(pagesDir, page), 'utf8');
  if (!source.includes('<!--lang-switcher-->')) problems.push(`${page}: thiếu chỗ đặt <!--lang-switcher-->`);
  for (const lang of LANGS) output.set(inDir(lang, page), buildPage(source, page, lang));
}

const shellSource = fs.readFileSync(path.join(pagesDir, SHELL), 'utf8');
for (const lang of LANGS) output.set(inDir(lang, '404.html'), build404(shellSource, lang, !lang.dir));
for (const lang of LANGS) output.set(inDir(lang, '.htaccess'), `ErrorDocument 404 /${inDir(lang, '404.html')}\n`);

// "/en/" được yêu cầu như một địa chỉ thay thế: chuyển về "/" (bản tiếng Anh chính thức).
output.set('en/index.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>VIETSPICES</title>
<meta http-equiv="refresh" content="0; url=../index.html">
<link rel="canonical" href="${pageUrl('index.html', LANGS[0])}"></head>
<body><a href="../index.html">VIETSPICES</a></body></html>
`);

const alternates = (page) => [
  ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.htmlLang}" href="${pageUrl(page, l)}"/>`),
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(page, LANGS[0])}"/>`,
].join('\n');
output.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.flatMap((page) => LANGS.map((lang) => `  <url>\n    <loc>${pageUrl(page, lang)}</loc>\n${alternates(page)}\n  </url>`)).join('\n')}
</urlset>
`);
output.set('robots.txt', `User-agent: *\nAllow: /\nDisallow: /i18n/\n\nSitemap: ${SITE}/sitemap.xml\n`);

for (const [key, page] of missing) problems.push(`Thiếu bản dịch (${page}): "${key}"`);
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} lỗi – chưa ghi file nào.`);
  process.exit(1);
}
const unused = [...dict.keys()].filter((k) => !used.has(k) && !['Chọn ngôn ngữ', 'Danh sách ngôn ngữ'].includes(k));
if (unused.length) console.warn(`Cảnh báo: ${unused.length} bản dịch không còn được dùng:\n  ${unused.join('\n  ')}`);

if (!CHECK_ONLY) {
  for (const [file, content] of output) {
    const target = path.join(ROOT, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, 'utf8');
  }
}
console.log(`${CHECK_ONLY ? 'Kiểm tra xong' : 'Đã ghi'}: ${PAGES.length} trang × ${LANGS.length} ngôn ngữ, ${output.size} file, ${dict.size} câu dịch.`);
