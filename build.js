// Build step: obfuscate the inline JS in bharat.source.html -> bharat.html
// Usage: node build.js   (run after editing bharat.source.html)
const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const SRC = path.join(__dirname, 'bharat.source.html');
const OUT = path.join(__dirname, 'bharat.html');

let html = fs.readFileSync(SRC, 'utf8');

// Grab the LAST <script>...</script> block (the inline app code; the d3 tag is self-closing/CDN)
const re = /<script>([\s\S]*?)<\/script>/g;
let match, last = null;
while ((match = re.exec(html)) !== null) last = match;
if (!last) { console.error('No inline <script> block found.'); process.exit(1); }

const original = last[1];
const obf = JavaScriptObfuscator.obfuscate(original, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.6,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.3,
  identifierNamesGenerator: 'hexadecimal',
  numbersToExpressions: true,
  simplify: true,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 1,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: true,
  splitStringsChunkLength: 6,
  transformObjectKeys: true,
  selfDefending: true,
}).getObfuscatedCode();

html = html.slice(0, last.index) + '<script>' + obf + '</script>' + html.slice(last.index + last[0].length);
fs.writeFileSync(OUT, html, 'utf8');
console.log('✓ Obfuscated build written to bharat.html (' + obf.length + ' chars of obfuscated JS)');
