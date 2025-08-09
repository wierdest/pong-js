// esses imports que são ativados com a type: modules no package.json
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;

// Permite usar __dirname com ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir arquivos estáticos de dentro de uma pasta public
app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`pong-js rodando em http://localhost:${port}`);
});
