// Every .astro file in this folder is registered automatically by its file name.
// So after you add `src/sketches/MyNewSketch.astro`, you can write
//   <Sketch name="MyNewSketch" />
// in any Markdown/MDX file, or use `thumbnail: MyNewSketch` in an article's front matter.
// Files starting with "_" (like _Template.astro) are skipped.

const modules = import.meta.glob('./*.astro', { eager: true }) as Record<string, { default: unknown }>;

export const sketches: Record<string, any> = Object.fromEntries(
  Object.entries(modules)
    .map(([path, mod]) => [path.replace('./', '').replace('.astro', ''), mod.default] as const)
    .filter(([name]) => !name.startsWith('_')),
);

export const sketchNames = Object.keys(sketches).sort();
