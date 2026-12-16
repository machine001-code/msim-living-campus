const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const shellPath = path.join(root, 'src', 'app-shell.html');
let html = fs.readFileSync(shellPath, 'utf8');

const cssPath = path.join(root, 'src', 'ui', 'theme.css');
const css = fs.readFileSync(cssPath, 'utf8');
const cssLink = /<link\s+rel=["']stylesheet["']\s+href=["']src\/ui\/theme\.css["']\s*\/?\s*>/i;
if (!cssLink.test(html)) throw new Error('Could not find the theme.css link in src/app-shell.html');
html = html.replace(cssLink, `<style data-bundled-from="src/ui/theme.css">\n${css}\n</style>`);

const scriptPattern = /<script\s+src=["']([^"']+)["']\s*>\s*<\/script>/gi;
const bundled = [];
html = html.replace(scriptPattern, (_match, relativePath) => {
  const absolutePath = path.resolve(root, relativePath);
  if (!absolutePath.startsWith(root + path.sep)) throw new Error(`Unsafe asset path: ${relativePath}`);
  if (!fs.existsSync(absolutePath)) throw new Error(`Missing script dependency: ${relativePath}`);
  const source = fs.readFileSync(absolutePath, 'utf8').replace(/<\/script/gi, '<\\/script');
  bundled.push(relativePath);
  return `<script data-bundled-from="${relativePath}">\n${source}\n</script>`;
});

const remainingCss = /<link\s+rel=["']stylesheet["']\s+href=/i.test(html);
const remainingScripts = /<script\s+src=/i.test(html);
if (remainingCss || remainingScripts) throw new Error('Standalone build still contains external CSS or JavaScript dependencies');
if (!bundled.includes('src/data-institutions.js') || !bundled.includes('src/data-cohort.js') || !bundled.includes('src/systems/cohort-engine.js') || !bundled.includes('src/systems/campus-calendar.js') || !bundled.includes('src/ui/integration.js')) {
  throw new Error('Campus catalog, cohort engine, calendar engine, or UI integration was not bundled');
}

html = html.replace('<meta charset="utf-8" />', '<meta charset="utf-8" />\n<meta name="msim-build" content="1.0.1-standalone" />');
html = html.replace(/<title>[^<]*MSIM[^<]*<\/title>/i, '<title>MSIM — Master\'s Life Simulator · Version 1.0.1</title>');
const outputPath = path.join(root, 'index.html');
fs.writeFileSync(outputPath, html);
console.log(`Built standalone index.html with ${bundled.length} local scripts and embedded theme CSS (${Buffer.byteLength(html)} bytes).`);
console.log('Bundled scripts:', bundled.join(', '));
