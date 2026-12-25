// Servidor local da página de desenvolvimento. Na pasta do jogo: node dev/server.mjs [porta]
// Entrega os arquivos do jogo e tira os tipos dos .ts, para a página usar o mesmo arquivo de regras.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { stripTypeScriptTypes } from "node:module";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// O aviso "ExperimentalWarning" do Node sobre tirar tipos só assusta; os outros avisos continuam.
process.removeAllListeners("warning").on("warning", (warning) => warning.name === "ExperimentalWarning" || console.warn(warning.message));

const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.argv[2] ?? 8000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".ts": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".wasm": "application/wasm",
  ".webp": "image/webp",
  ".png": "image/png",
};

// As mesmas restrições que o jogo terá no hub, para um erro aparecer já aqui.
const rules = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; connect-src 'self'; require-trusted-types-for 'script'; trusted-types 'none'";

const server = createServer(async (request, response) => {
  try {
    // Só este computador, só a pasta do jogo e nenhum arquivo escondido.
    if (!/^(127\.0\.0\.1|localhost)(:|$)/.test(request.headers.host ?? "")) throw new Error("host");
    const { pathname } = new URL(request.url, "http://localhost");
    let file = resolve(root, "." + decodeURIComponent(pathname));
    if (!file.startsWith(root) || file.slice(root.length).split(sep).some((part) => part.startsWith("."))) throw new Error("fora");
    if (pathname.endsWith("/")) file = resolve(file, "index.html");
    let body = await readFile(file);
    if (extname(file) === ".ts") body = stripTypeScriptTypes(body.toString());
    const headers = { "Content-Type": types[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" };
    // O jogo roda isolado e precisa desta permissão para carregar os próprios arquivos.
    if (file.startsWith(resolve(root, "web") + sep)) headers["Access-Control-Allow-Origin"] = "*";
    if (pathname === "/dev/frame.html") headers["Content-Security-Policy"] = rules;
    response.writeHead(200, headers);
    response.end(body);
  } catch (error) {
    if (request.url.endsWith(".ts")) console.error(`Erro em ${request.url}:\n${error.message}`);
    response.writeHead(404).end();
  }
});
server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `A porta ${port} está ocupada. Rode: node dev/server.mjs ${port + 10}` : error.message);
  process.exit(1);
});
server.listen(port, "127.0.0.1", () => console.log(`Abra http://127.0.0.1:${port}/dev/  (Ctrl+C desliga)`));
