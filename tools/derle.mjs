// node tools/derle.mjs  ->  graf.js   (three ve esbuild: NODE_MODULES ortam değişkenindeki klasörden)
import { createRequire } from 'node:module'; import path from 'node:path';
const K = path.resolve(process.env.NODE_MODULES || 'node_modules'), { build } = createRequire(path.join(K, 'x.js'))('esbuild');
await build({ entryPoints: ['src/graf.js'], outfile: 'graf.js', bundle: true, minify: true, format: 'esm', target: 'es2022', charset: 'utf8', legalComments: 'eof', nodePaths: [K] });
