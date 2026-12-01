// Builds the shipped page from src/index.html: minified CSS, minified and name-mangled JavaScript,
// no comments or extra whitespace. Usage: node build/minify.cjs <in.html> <out.html>
const fs = require('fs');
const esbuild = require('esbuild');
const [, , inPath, outPath] = process.argv;
let html = fs.readFileSync(inPath, 'utf8');
const css = (s) => esbuild.transformSync(s, { loader: 'css', minify: true }).code.trim();
const js = (s) => esbuild.transformSync(s, { loader: 'js', minify: true, target: 'es2019', legalComments: 'none' }).code.trim();
html = html.replace(/<style>([\s\S]*?)<\/style>/g, (_, s) => `<style>${css(s)}</style>`);
html = html.replace(/<script>([\s\S]*?)<\/script>/g, (_, s) => `<script>${js(s)}</script>`);
html = html.replace(/<!--[\s\S]*?-->/g, '');
// collapse whitespace between tags only (text inside elements is left alone)
html = html.replace(/>\s+</g, '><').trim() + '\n';
fs.writeFileSync(outPath, html);
console.log(`${inPath} ${fs.statSync(inPath).size} B -> ${outPath} ${fs.statSync(outPath).size} B`);
