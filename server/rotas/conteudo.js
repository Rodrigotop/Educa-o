/* Leitura (aluno e master) e dados do próprio usuário. Escrita estrutural: estrutura.js */
const express = require("express");
const router = express.Router();
const db = require("../db");
const { z, rota, validar, erroHttp, id, texto } = require("../validacao");


async function buscarTopico(topicoId) {
  const [linhas] = await db.execute("SELECT id, conteudo FROM topicos WHERE id = ?", [validar(id, topicoId)]);
  if (!linhas[0]) throw erroHttp(404, "Tópico não encontrado.");
  return linhas[0];
}

/* ---------- Catálogo ---------- */
router.get("/catalogo", rota(async (req, res) => {
  const [materias] = await db.execute("SELECT id, slug, nome, icone FROM materias ORDER BY id");
  const [categorias] = await db.execute("SELECT id, materia_id, nome FROM categorias ORDER BY id");
  const [topicos] = await db.execute(
    "SELECT id, materia_id, categoria_id, slug, titulo, resumo FROM topicos ORDER BY id");
  const [progresso] = await db.execute(
    "SELECT topico_id, status FROM progresso WHERE usuario_id = ?", [req.usuario.id]);
  res.json({ materias, categorias, topicos, progresso });
}));

/* ---------- Conteúdo e anotações do próprio usuário ---------- */
router.get("/topicos/:id/estudo", rota(async (req, res) => {
  const topico = await buscarTopico(req.params.id);
  const [p] = await db.execute(
    "SELECT status, nota FROM progresso WHERE usuario_id = ? AND topico_id = ?", [req.usuario.id, topico.id]);
  const [prints] = await db.execute(
    "SELECT id, nome FROM prints WHERE usuario_id = ? AND topico_id = ? ORDER BY id", [req.usuario.id, topico.id]);
  res.json({
    conteudo: topico.conteudo ? JSON.parse(topico.conteudo) : null,
    status: p[0]?.status || "pendente",
    nota: p[0]?.nota || "",
    prints
  });
}));

/* Cada usuário só grava o PRÓPRIO progresso: o id vem da sessão, nunca do corpo */
router.put("/topicos/:id/status", rota(async (req, res) => {
  const d = validar(z.object({ status: z.enum(["pendente", "revisar", "concluido"]) }).strict(), req.body);
  const topico = await buscarTopico(req.params.id);
  await db.execute(
    `INSERT INTO progresso (usuario_id, topico_id, status) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE status = VALUES(status)`, [req.usuario.id, topico.id, d.status]);
  res.json({ ok: true });
}));

router.put("/topicos/:id/nota", rota(async (req, res) => {
  const d = validar(z.object({ nota: z.string().max(5000) }).strict(), req.body);
  const topico = await buscarTopico(req.params.id);
  await db.execute(
    `INSERT INTO progresso (usuario_id, topico_id, nota) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE nota = VALUES(nota)`, [req.usuario.id, topico.id, d.nota]);
  res.json({ ok: true });
}));

/* ---------- Prints ---------- */
/* O tipo é decidido pelos primeiros bytes do arquivo, não pelo que o navegador diz */
function tipoDaImagem(b) {
  if (b.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "image/png";
  if (b.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"))) return "image/jpeg";
  if (/^GIF8[79]a/.test(b.toString("latin1", 0, 6))) return "image/gif";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  return null;
}

router.post("/topicos/:id/prints",
  express.raw({ type: "application/octet-stream", limit: "5mb" }), rota(async (req, res) => {
    const { nome } = validar(z.object({ nome: texto(160) }).strict(), req.query);
    const mime = Buffer.isBuffer(req.body) ? tipoDaImagem(req.body) : null;
    if (!mime) throw erroHttp(400, "Envie uma imagem PNG, JPG, GIF ou WEBP.");
    const topico = await buscarTopico(req.params.id);
    const [[{ total }]] = await db.execute(
      "SELECT COUNT(*) AS total FROM prints WHERE usuario_id = ?", [req.usuario.id]);
    if (total >= 100) throw erroHttp(400, "Limite de 100 imagens por usuário.");
    await db.execute("INSERT INTO prints (usuario_id, topico_id, nome, mime, dados) VALUES (?, ?, ?, ?, ?)",
      [req.usuario.id, topico.id, nome, mime, req.body]);
    res.status(201).json({ ok: true });
  }));

router.get("/prints/:id", rota(async (req, res) => {
  const [l] = await db.execute("SELECT mime, dados FROM prints WHERE id = ? AND usuario_id = ?",
    [validar(id, req.params.id), req.usuario.id]);
  if (!l[0]) throw erroHttp(404, "Imagem não encontrada.");
  res.type(l[0].mime).send(Buffer.from(l[0].dados));
}));

router.delete("/prints/:id", rota(async (req, res) => {
  const [r] = await db.execute("DELETE FROM prints WHERE id = ? AND usuario_id = ?",
    [validar(id, req.params.id), req.usuario.id]);
  if (!r.affectedRows) throw erroHttp(404, "Imagem não encontrada.");
  res.json({ ok: true });
}));

/* ---------- Videoaulas: todos assistem, só o master altera ---------- */
router.get("/topicos/:id/videoaulas", rota(async (req, res) => {
  const topico = await buscarTopico(req.params.id);
  const [linhas] = await db.execute(
    "SELECT id, titulo, url_video FROM videoaulas WHERE topico_id = ? ORDER BY id", [topico.id]);
  res.json(linhas);
}));

module.exports = router;
