// Usage: npm run new:sketch MySketchName
// Creates src/sketches/MySketchName.astro from the template. Use it anywhere with <Sketch name="MySketchName" />.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const name = process.argv[2];
if (!name || !/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error('Give the sketch a PascalCase name, e.g.  npm run new:sketch TutorsLevelUp');
  process.exit(1);
}
const target = `src/sketches/${name}.astro`;
if (existsSync(target)) { console.error(`${target} already exists.`); process.exit(1); }

const template = readFileSync('src/sketches/_Template.astro', 'utf8')
  .replace(/^\/\/ TEMPLATE.*\n/m, `// ${name}: describe this sketch\n`);
writeFileSync(target, template);
console.log(`Created ${target}\nUse it in any .mdx file with:  <Sketch name="${name}" />`);
