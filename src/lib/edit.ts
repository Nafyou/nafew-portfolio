// Tags rendered text with where it came from, so the dev-only inline editor can save edits
// back to the right file. In production builds these return {} and add nothing to the HTML.
//
//   <h1 {...edit(HOME_FILE, 'hero.heading')}>       → a field in a JSON file (dot path, numbers for list items)
//   <h3 {...edit(entry.filePath, 'title')}>          → a frontmatter field in a .md/.mdx file
//   <div {...editBody(entry.filePath)}><Content/>    → paragraphs and headings in a Markdown body
const DEV = import.meta.env.DEV;

export function edit(file: string | undefined, path: string, opts: { html?: boolean } = {}) {
  if (!DEV || !file) return {};
  return { 'data-edit': `${file}::${path}`, ...(opts.html ? { 'data-edit-html': '' } : {}) };
}

export function editBody(file: string | undefined) {
  if (!DEV || !file) return {};
  return { 'data-edit-body': file };
}
