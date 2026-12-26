/* Sessões e permissões */
const crypto = require("crypto");
const db = require("./db");
const { erroHttp, rota } = require("./validacao");

const COOKIE = "sessao";
const DURACAO = 1000 * 60 * 60 * 12; // 12 horas
const hash = (token) => crypto.createHash("sha256").update(token).digest("hex");
const opcoesCookie = () => ({
  httpOnly: true,                               // JavaScript não lê
  sameSite: "strict",                           // não é enviado por outros sites
  secure: process.env.NODE_ENV === "production", // só HTTPS em produção
  path: "/"
});

function lerToken(req) {
  const par = (req.headers.cookie || "").split(";").map((p) => p.trim())
    .find((p) => p.startsWith(`${COOKIE}=`));
  return par ? par.slice(COOKIE.length + 1) : null;
}

async function criarSessao(res, usuarioId) {
  const token = crypto.randomBytes(32).toString("hex");
  await db.execute("DELETE FROM sessoes WHERE expira_em < ?", [Date.now()]);
  await db.execute("INSERT INTO sessoes (token_hash, usuario_id, expira_em) VALUES (?, ?, ?)",
    [hash(token), usuarioId, Date.now() + DURACAO]);
  res.cookie(COOKIE, token, { ...opcoesCookie(), maxAge: DURACAO });
}

/* Invalida no servidor a sessão do cookie recebido, se houver */
async function apagarSessao(req) {
  const token = lerToken(req);
  if (token) await db.execute("DELETE FROM sessoes WHERE token_hash = ?", [hash(token)]);
}

async function encerrarSessao(req, res) {
  await apagarSessao(req);
  res.clearCookie(COOKIE, opcoesCookie());
}

/* Autenticação: o papel (role) é lido do banco a CADA requisição */
const exigirLogin = rota(async (req, res, next) => {
  const token = lerToken(req);
  if (token) {
    const [linhas] = await db.execute(
      `SELECT u.id, u.nome, u.email, u.role FROM sessoes s
       JOIN usuarios u ON u.id = s.usuario_id
       WHERE s.token_hash = ? AND s.expira_em > ? AND u.ativo = 1`,
      [hash(token), Date.now()]);
    req.usuario = linhas[0];
  }
  if (!req.usuario) throw erroHttp(401, "Faça login para continuar.");
  next();
});

/* Autorização: somente master */
function exigirMaster(req, res, next) {
  next(req.usuario.role === "master" ? undefined : erroHttp(403, "Acesso restrito ao master."));
}

/* Master sempre pode estudar; aluno só se o master liberar */
async function podeEstudar(usuario) {
  if (usuario.role === "master") return true;
  const [linhas] = await db.execute("SELECT valor FROM configuracoes WHERE chave = ?", ["aluno_resumos"]);
  return linhas[0]?.valor === "1";
}

const exigirEstudo = rota(async (req, res, next) => {
  if (!(await podeEstudar(req.usuario))) throw erroHttp(403, "Recurso não liberado para alunos.");
  next();
});

/* Registro das ações do master */
const auditar = (usuarioId, acao, detalhe) =>
  db.execute("INSERT INTO auditoria (usuario_id, acao, detalhe) VALUES (?, ?, ?)",
    [usuarioId, acao, String(detalhe).slice(0, 500)]);

module.exports = { criarSessao, apagarSessao, encerrarSessao, exigirLogin, exigirMaster, exigirEstudo, podeEstudar, auditar };
