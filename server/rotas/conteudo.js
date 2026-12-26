/* Matérias, categorias, tópicos, progresso, prints e videoaulas */
const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../auth");
const { z, rota, validar, erroHttp, id, texto, slug, urlDeVideo } = require("../validacao");

const { exigirMaster: master, exigirEstudo: estudo, auditar } = auth;

async function buscarTopico(topicoId) {
  const [linhas] = await db.execute("SELECT id, conteudo FROM topicos WHERE id = ?", [validar(id, topicoId)]);
  if (!linhas[0]) throw erroHttp(404, "Tópico não encontrado.");
  return linhas[0];
}

/* ---------- Catálogo ---------- */
router.get("/catalogo", rota(async (req, res) => {
  const libera = await auth.podeEstudar(req.usuario);
  const [materias] = await db.execute("SELECT id, slug, nome, icone FROM materias ORDER BY id");
  const [categorias] = await db.execute("SELECT id, materia_id, nome FROM categorias ORDER BY id");
  const [topicos] = await db.execute(
    "SELECT id, materia_id, categoria_id, slug, titulo, resumo FROM topicos ORDER BY id");
  const [progresso] = libera
    ? await db.execute("SELECT topico_id, status FROM progresso WHERE usuario_id = ?", [req.usuario.id])
    : [[]];
  // Sem liberação, o resumo nem sai do servidor
  if (!libera) topicos.forEach((t) => delete t.resumo);
  res.json({ materias, categorias, topicos, progresso });
}));

/* ---------- Estrutura (somente master) ---------- */
router.post("/materias", master, rota(async (req, res) => {
  const d = validar(z.object({ slug, nome: texto(100), icone: texto(16) }).strict(), req.body);
  const [r] = await db.execute("INSERT INTO materias (slug, nome, icone) VALUES (?, ?, ?)",
    [d.slug, d.nome, d.icone]);
  await auditar(req.usuario.id, "criar_materia", d.nome);
  res.status(201).json({ id: r.insertId });
}));

router.put("/materias/:id", master, rota(async (req, res) => {
  const d = validar(z.object({ nome: texto(100), icone: texto(16) }).strict(), req.body);
  const [r] = await db.execute("UPDATE materias SET nome = ?, icone = ? WHERE id = ?",
    [d.nome, d.icone, validar(id, req.params.id)]);
  if (!r.affectedRows) throw erroHttp(404, "Matéria não encontrada.");
  await auditar(req.usuario.id, "editar_materia", d.nome);
  res.json({ ok: true });
}));

router.post("/categorias", master, rota(async (req, res) => {
  const d = validar(z.object({ materia_id: id, nome: texto(120) }).strict(), req.body);
  const [r] = await db.execute("INSERT INTO categorias (materia_id, nome) VALUES (?, ?)",
    [d.materia_id, d.nome]);
  await auditar(req.usuario.id, "criar_categoria", d.nome);
  res.status(201).json({ id: r.insertId });
}));

router.post("/topicos", master, rota(async (req, res) => {
  const d = validar(z.object({
    materia_id: id, categoria_id: id.nullable(), slug, titulo: texto(160), resumo: texto(5000)
  }).strict(), req.body);
  if (d.categoria_id) {
    const [c] = await db.execute("SELECT id FROM categorias WHERE id = ? AND materia_id = ?",
      [d.categoria_id, d.materia_id]);
    if (!c[0]) throw erroHttp(400, "A categoria não pertence a essa matéria.");
  }
  const [r] = await db.execute(
    "INSERT INTO topicos (materia_id, categoria_id, slug, titulo, resumo) VALUES (?, ?, ?, ?, ?)",
    [d.materia_id, d.categoria_id, d.slug, d.titulo, d.resumo]);
  await auditar(req.usuario.id, "criar_topico", d.titulo);
  res.status(201).json({ id: r.insertId });
}));

router.put("/topicos/:id", master, rota(async (req, res) => {
  const d = validar(z.object({ titulo: texto(160), resumo: texto(5000) }).strict(), req.body);
  const topico = await buscarTopico(req.params.id);
  await db.execute("UPDATE topicos SET titulo = ?, resumo = ? WHERE id = ?", [d.titulo, d.resumo, topico.id]);
  await auditar(req.usuario.id, "editar_topico", d.titulo);
  res.json({ ok: true });
}));

/* ---------- Conteúdo e anotações do usuário (liberação para alunos) ---------- */
router.get("/topicos/:id/estudo", estudo, rota(async (req, res) => {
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
router.put("/topicos/:id/status", estudo, rota(async (req, res) => {
  const d = validar(z.object({ status: z.enum(["pendente", "revisar", "concluido"]) }).strict(), req.body);
  const topico = await buscarTopico(req.params.id);
  await db.execute(
    `INSERT INTO progresso (usuario_id, topico_id, status) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE status = VALUES(status)`, [req.usuario.id, topico.id, d.status]);
  res.json({ ok: true });
}));

router.put("/topicos/:id/nota", estudo, rota(async (req, res) => {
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

router.post("/topicos/:id/prints", estudo,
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

router.get("/prints/:id", estudo, rota(async (req, res) => {
  const [l] = await db.execute("SELECT mime, dados FROM prints WHERE id = ? AND usuario_id = ?",
    [validar(id, req.params.id), req.usuario.id]);
  if (!l[0]) throw erroHttp(404, "Imagem não encontrada.");
  res.type(l[0].mime).send(Buffer.from(l[0].dados));
}));

router.delete("/prints/:id", estudo, rota(async (req, res) => {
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

router.post("/topicos/:id/videoaulas", master, rota(async (req, res) => {
  const d = validar(z.object({ titulo: texto(160), url_video: texto(500) }).strict(), req.body);
  const url = urlDeVideo(d.url_video);
  if (!url) throw erroHttp(400, "Use um link do YouTube, Vimeo ou Google Drive.");
  const topico = await buscarTopico(req.params.id);
  await db.execute("INSERT INTO videoaulas (topico_id, titulo, url_video, criado_por) VALUES (?, ?, ?, ?)",
    [topico.id, d.titulo, url, req.usuario.id]);
  await auditar(req.usuario.id, "anexar_videoaula", `tópico ${topico.id}: ${d.titulo} ${url}`);
  res.status(201).json({ ok: true });
}));

router.delete("/videoaulas/:id", master, rota(async (req, res) => {
  const videoId = validar(id, req.params.id);
  const [r] = await db.execute("DELETE FROM videoaulas WHERE id = ?", [videoId]);
  if (!r.affectedRows) throw erroHttp(404, "Videoaula não encontrada.");
  await auditar(req.usuario.id, "remover_videoaula", `id ${videoId}`);
  res.json({ ok: true });
}));

module.exports = router;
