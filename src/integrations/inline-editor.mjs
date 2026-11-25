// Dev-only inline editor: the server half.
// `npm run dev` adds a POST /__inline-edit endpoint that writes edits from the page back into
// src/ (JSON fields, Markdown frontmatter, Markdown body blocks). It is never part of a build.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ALLOWED_EXT = new Set(['.json', '.md', '.mdx']);

export default function inlineEditor() {
  return {
    name: 'inline-editor',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        const root = server.config.root;
        const srcDir = path.resolve(root, 'src');

        server.middlewares.use('/__inline-edit', async (req, res) => {
          if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
          try {
            const body = JSON.parse(await readBody(req));
            const abs = path.resolve(root, String(body.file || ''));
            if (!abs.startsWith(srcDir + path.sep) || !ALLOWED_EXT.has(path.extname(abs))) {
              throw new Error(`Not an editable file: ${body.file}`);
            }
            const before = await readFile(abs, 'utf8');
            let after;
            if (body.kind === 'field' && abs.endsWith('.json')) after = setJsonField(before, body.path, body.value);
            else if (body.kind === 'field') after = setFrontmatterField(before, body.path, body.value);
            else if (body.kind === 'block') after = replaceBodyBlock(before, body.oldText, body.newMarkdown);
            else throw new Error('Unknown edit kind');

            if (after !== before) await writeFile(abs, after);
            logger.info(`saved ${body.file}${body.path ? ` → ${body.path}` : ''}`);
            send(res, 200, { ok: true, file: body.file });
          } catch (err) {
            logger.warn(String(err.message || err));
            send(res, 400, { ok: false, error: String(err.message || err) });
          }
        });
      },
    },
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 1e6) reject(new Error('Too large')); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

// ── JSON: hero.proof.0.big ─────────────────────────────────────
function setJsonField(text, dotPath, value) {
  const obj = JSON.parse(text);
  const keys = String(dotPath).split('.');
  let cur = obj;
  for (const k of keys.slice(0, -1)) {
    if (cur == null || typeof cur !== 'object' || !(k in cur)) throw new Error(`No field ${dotPath}`);
    cur = cur[k];
  }
  const last = keys.at(-1);
  if (typeof cur[last] !== 'string') throw new Error(`${dotPath} is not a text field`);
  cur[last] = String(value);
  return JSON.stringify(obj, null, 2) + '\n';
}

// ── Frontmatter: `key: value` on one line ─────────────────────
function setFrontmatterField(text, key, value) {
  if (!/^[A-Za-z_][\w-]*$/.test(key)) throw new Error(`Bad field name: ${key}`);
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error('File has no frontmatter');
  const line = `${key}: ${JSON.stringify(String(value))}`; // JSON strings are valid YAML
  const re = new RegExp(`^${key}:.*$`, 'm');
  const fm = re.test(m[1]) ? m[1].replace(re, line) : `${m[1]}\n${line}`;
  return text.replace(m[0], `---\n${fm}\n---`);
}

// ── Body: find the paragraph/heading whose visible text matches, swap its inner text ──
const WRAPPERS = [
  /^(#{1,6} )([\s\S]*)()$/,                 // ## Heading
  /^(<Caption>)([\s\S]*)(<\/Caption>)$/,    // <Caption>…</Caption>
  /^(<p[^>]*>)([\s\S]*)(<\/p>)$/,           // <p class="lede">…</p>
  /^((?:[-*]|\d+\.) )([\s\S]*)()$/,         // single-line list item block
  /^()([\s\S]*)()$/,                        // plain paragraph
];
function splitWrapper(block) {
  for (const re of WRAPPERS) { const m = block.match(re); if (m) return { pre: m[1], inner: m[2], post: m[3] }; }
}
// Markdown renders "smart" punctuation, so compare both sides in one plain form.
const norm = (s) => s
  .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
  .replace(/\u2026/g, '...').replace(/\u2014/g, '---').replace(/\u2013/g, '--')
  .replace(/\s+/g, ' ').trim();
function visibleText(md) {
  return norm(md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1').replace(/(^|\W)_([^_]+)_(?=\W|$)/g, '$1$2')
    .replace(/`([^`]*)`/g, '$1'));
}
function replaceBodyBlock(text, oldText, newMarkdown) {
  const fm = text.match(/^---\n[\s\S]*?\n---\n?/);
  const head = fm ? fm[0] : '';
  const bodyText = text.slice(head.length);
  const target = norm(String(oldText));
  const parts = bodyText.split(/(\n{2,})/); // keep separators so the file round-trips exactly
  const hits = [];
  parts.forEach((p, i) => {
    if (i % 2 === 1) return;
    const w = splitWrapper(p.trim());
    if (w && visibleText(w.inner) === target) hits.push({ i, w, lead: p.match(/^\s*/)[0], trail: p.match(/\s*$/)[0] });
  });
  if (hits.length === 0) throw new Error("Couldn't find that paragraph in the file. Edit it in the file directly.");
  if (hits.length > 1) throw new Error('That text appears more than once in the file. Edit it in the file directly.');
  const { i, w, lead, trail } = hits[0];
  const clean = String(newMarkdown).replace(/\s*\n\s*/g, ' ').trim();
  if (!clean) throw new Error('Empty text. Delete paragraphs in the file directly.');
  parts[i] = `${lead}${w.pre}${clean}${w.post}${trail}`;
  return head + parts.join('');
}
