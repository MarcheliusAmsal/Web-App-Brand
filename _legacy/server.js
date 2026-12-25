import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const allowedFiles = new Set([
  '/index.html',
  '/navigation.js',
  '/01-katalog-koleksi-nevermind.html',
  '/02-nevermind-fungsional-arsitektural.html',
  '/03-technical-jacket-01-nevermind.html',
  '/04-hubungi-kami-nevermind-wear.html',
  '/05-tentang-kami-nevermind.html',
  '/06-pembayaran-nevermind.html',
  '/07-admin-panel-nevermind.html',
]);

app.disable('x-powered-by');

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '02-nevermind-fungsional-arsitektural.html'));
});

app.use((req, res, next) => {
  if (allowedFiles.has(req.path)) {
    return res.sendFile(path.join(__dirname, req.path.slice(1)));
  }
  next();
});

app.use((req, res) => {
  if (req.path === '/favicon.ico') {
    return res.status(204).end();
  }
  res.status(404).sendFile(path.join(__dirname, '02-nevermind-fungsional-arsitektural.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`NEVERMIND static server running at http://${HOST}:${PORT}`);
});
