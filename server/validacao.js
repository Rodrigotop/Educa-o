const { z } = require("zod");

/* Erro com código HTTP, tratado no final de app.js */
const erroHttp = (status, mensagem) => Object.assign(new Error(mensagem), { status });

/* Envolve rotas async para que erros cheguem ao tratador */
const rota = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/* Valida com zod; campos desconhecidos são recusados pelos esquemas .strict() */
function validar(esquema, dados) {
  const r = esquema.safeParse(dados ?? {});
  if (!r.success) throw erroHttp(400, "Dados inválidos. Confira os campos e os limites.");
  return r.data;
}

const id = z.coerce.number().int().positive();
const texto = (max) => z.string().trim().min(1).max(max);
const email = z.string().trim().toLowerCase().email().max(190);
const senha = z.string().min(10).max(72); // 72 é o limite do bcrypt
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).max(80);

/* Só http/https e domínios confiáveis. Retorna a URL normalizada ou null. */
function urlDeVideo(entrada) {
  let url;
  try { url = new URL(entrada); } catch { return null; }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port) return null;
  const site = url.hostname.replace(/^(www|m)\./, "");
  const permitido = ["youtube.com", "youtu.be", "vimeo.com", "player.vimeo.com", "drive.google.com"];
  if (!permitido.includes(site)) return null;
  url.protocol = "https:";
  return url.href.length <= 500 ? url.href : null;
}

module.exports = { z, erroHttp, rota, validar, id, texto, email, senha, slug, urlDeVideo };
