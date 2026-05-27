import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const distClientDir = path.join(__dirname, 'dist', 'client');
const assetsDir = path.join(distClientDir, 'assets');

const files = fs.readdirSync(assetsDir);
const indexJs = files.find(f => f.startsWith('index-') && f.endsWith('.js'));

if (!indexJs) {
  console.error('Could not find index-*.js in assets directory');
  process.exit(1);
}

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lumina AI - Website Reviewer</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/${indexJs}"></script>
  </body>
</html>
`;

fs.writeFileSync(path.join(distClientDir, 'index.html'), html);
console.log(`Created dist/client/index.html with /assets/${indexJs}`);
