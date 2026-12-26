/* Matérias, categorias, tópicos e videoaulas: ESCRITA exclusiva do master.
   Toda rota passa por exigirMaster (403 para aluno). */
const router = require("express").Router();
const db = require("../db");
const { exigirMaster: master, auditar } = require("../auth");
const { z, rota, validar, erroHttp, id, texto, slug, urlDeVideo } = require("../validacao");

/* Tudo dentro da transação vale, ou nada vale */
async function transacao(acao) {
  const conexao = await db.getConnection();
  try {
    await conexao.beginTransaction();
    const resultado = await acao(conexao);
    await conexao.commit();
    return resultado;
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
}

async function um(sql, valores, mensagem) {
  const [linhas] = await db.execute(sql, valores);
  if (!linhas[0]) throw erroHttp(404, mensagem);
  return linhas[0];
}
const acharMateria = (v) => um("SELECT id, slug, nome FROM materias WHERE id = ?", [validar(id, v)], "Matéria não encontrada.");
const acharCategoria = (v) => um("SELECT id, materia_id, nome FROM categorias WHERE id = ?", [validar(id, v)], "Categoria não encontrada.");
const acharTopico = (v) => um("SELECT id, materia_id, categoria_id, titulo FROM topicos WHERE id = ?", [validar(id, v)], "Tópico não encontrado.");
const acharVideo = (v) => um("SELECT id, topico_id, titulo FROM videoaulas WHERE id = ?", [validar(id, v)], "Videoaula não encontrada.");

/* "painel" e "perfil" são endereços do próprio site */
const slugMateria = slug.refine((s) => !["painel", "perfil"].includes(s));
const materia = z.object({ slug: slugMateria, nome: texto(100), icone: texto(16) }).strict();

/* Formato das abas Resumo e Macetes (o mesmo que o site desenha) */
const par = z.tuple([z.string().max(1000), z.string().max(1000)]);
const conteudo = z.object({
  blocos: z.array(z.object({
    titulo: texto(200), texto: texto(5000), prova: z.string().max(1000).optional()
  }).strict()).max(20),
  atencao: z.string().max(2000),
  macetes: z.object({
    tabela: z.array(par).max(30), erros: z.array(par).max(20), eliminacao: z.array(z.string().max(1000)).max(20)
  }).strict().optional()
}).strict();

async function categoriaDaMateria(categoriaId, materiaId) {
  if (!categoriaId) return;
  const c = await acharCategoria(categoriaId);
  if (c.materia_id !== materiaId) throw erroHttp(400, "A categoria não pertence a essa matéria.");
}

/* ---------- Matérias ---------- */
router.post("/materias", master, rota(async (req, res) => {
  const d = validar(materia, req.body);
  const [r] = await db.execute("INSERT INTO materias (slug, nome, icone) VALUES (?, ?, ?)", [d.slug, d.nome, d.icone]);
  await auditar(req.usuario.id, "criar_materia", d.nome);
  res.status(201).json({ id: r.insertId });
}));

router.put("/materias/:id", master, rota(async (req, res) => {
  const d = validar(materia, req.body);
  const antes = await acharMateria(req.params.id);
  await db.execute("UPDATE materias SET slug = ?, nome = ?, icone = ? WHERE id = ?", [d.slug, d.nome, d.icone, antes.id]);
  await auditar(req.usuario.id, "renomear_materia", `${antes.nome} (${antes.slug}) -> ${d.nome} (${d.slug})`);
  res.json({ ok: true });
}));

/* Apaga os vínculos de um tópico e o próprio tópico */
async function apagarTopico(conexao, topicoId) {
  for (const tabela of ["progresso", "prints", "videoaulas"]) { // nomes fixos, nunca vindos do usuário
    await conexao.execute(`DELETE FROM ${tabela} WHERE topico_id = ?`, [topicoId]);
  }
  await conexao.execute("DELETE FROM topicos WHERE id = ?", [topicoId]);
}

router.delete("/materias/:id", master, rota(async (req, res) => {
  const m = await acharMateria(req.params.id);
  const total = await transacao(async (c) => {
    const [topicos] = await c.execute("SELECT id FROM topicos WHERE materia_id = ?", [m.id]);
    for (const t of topicos) await apagarTopico(c, t.id);
    await c.execute("DELETE FROM categorias WHERE materia_id = ?", [m.id]);
    await c.execute("DELETE FROM materias WHERE id = ?", [m.id]);
    return topicos.length;
  });
  await auditar(req.usuario.id, "excluir_materia", `${m.nome} (${total} tópicos)`);
  res.json({ ok: true });
}));

/* ---------- Categorias ---------- */
router.post("/categorias", master, rota(async (req, res) => {
  const d = validar(z.object({ materia_id: id, nome: texto(120) }).strict(), req.body);
  await acharMateria(d.materia_id);
  const [r] = await db.execute("INSERT INTO categorias (materia_id, nome) VALUES (?, ?)", [d.materia_id, d.nome]);
  await auditar(req.usuario.id, "criar_categoria", d.nome);
  res.status(201).json({ id: r.insertId });
}));

router.put("/categorias/:id", master, rota(async (req, res) => {
  const d = validar(z.object({ nome: texto(120) }).strict(), req.body);
  const c = await acharCategoria(req.params.id);
  await db.execute("UPDATE categorias SET nome = ? WHERE id = ?", [d.nome, c.id]);
  await auditar(req.usuario.id, "renomear_categoria", `${c.nome} -> ${d.nome}`);
  res.json({ ok: true });
}));

/* Os tópicos NÃO são apagados: ficam sem categoria */
router.delete("/categorias/:id", master, rota(async (req, res) => {
  const categoria = await acharCategoria(req.params.id);
  await transacao(async (c) => {
    await c.execute("UPDATE topicos SET categoria_id = NULL WHERE categoria_id = ?", [categoria.id]);
    await c.execute("DELETE FROM categorias WHERE id = ?", [categoria.id]);
  });
  await auditar(req.usuario.id, "excluir_categoria", categoria.nome);
  res.json({ ok: true });
}));

/* ---------- Tópicos ---------- */
router.post("/topicos", master, rota(async (req, res) => {
  const d = validar(z.object({
    materia_id: id, categoria_id: id.nullable(), slug, titulo: texto(160), resumo: texto(5000)
  }).strict(), req.body);
  await acharMateria(d.materia_id);
  await categoriaDaMateria(d.categoria_id, d.materia_id);
  const [r] = await db.execute(
    "INSERT INTO topicos (materia_id, categoria_id, slug, titulo, resumo) VALUES (?, ?, ?, ?, ?)",
    [d.materia_id, d.categoria_id, d.slug, d.titulo, d.resumo]);
  await auditar(req.usuario.id, "criar_topico", d.titulo);
  res.status(201).json({ id: r.insertId });
}));

/* categoria_id e conteudo são opcionais: ausentes = não mudam */
router.put("/topicos/:id", master, rota(async (req, res) => {
  const d = validar(z.object({
    titulo: texto(160), resumo: texto(5000), categoria_id: id.nullable().optional(), conteudo: conteudo.nullable().optional()
  }).strict(), req.body);
  const t = await acharTopico(req.params.id);
  const categoria = d.categoria_id === undefined ? t.categoria_id : d.categoria_id;
  await categoriaDaMateria(categoria, t.materia_id);
  await transacao(async (c) => {
    await c.execute("UPDATE topicos SET titulo = ?, resumo = ?, categoria_id = ? WHERE id = ?",
      [d.titulo, d.resumo, categoria, t.id]);
    if (d.conteudo !== undefined) {
      await c.execute("UPDATE topicos SET conteudo = ? WHERE id = ?",
        [d.conteudo && JSON.stringify(d.conteudo), t.id]);
    }
  });
  await auditar(req.usuario.id, "editar_topico", `${t.titulo} -> ${d.titulo}`);
  res.json({ ok: true });
}));

router.delete("/topicos/:id", master, rota(async (req, res) => {
  const t = await acharTopico(req.params.id);
  await transacao((c) => apagarTopico(c, t.id));
  await auditar(req.usuario.id, "excluir_topico", t.titulo);
  res.json({ ok: true });
}));

/* ---------- Videoaulas ---------- */
const video = z.object({ titulo: texto(160), url_video: texto(500) }).strict();
function validarVideo(corpo) {
  const d = validar(video, corpo);
  const url = urlDeVideo(d.url_video);
  if (!url) throw erroHttp(400, "Use um link do YouTube, Vimeo ou Google Drive.");
  return { titulo: d.titulo, url };
}

router.post("/topicos/:id/videoaulas", master, rota(async (req, res) => {
  const d = validarVideo(req.body);
  const t = await acharTopico(req.params.id);
  await db.execute("INSERT INTO videoaulas (topico_id, titulo, url_video, criado_por) VALUES (?, ?, ?, ?)",
    [t.id, d.titulo, d.url, req.usuario.id]);
  await auditar(req.usuario.id, "anexar_videoaula", `tópico ${t.id}: ${d.titulo} ${d.url}`);
  res.status(201).json({ ok: true });
}));

router.put("/videoaulas/:id", master, rota(async (req, res) => {
  const d = validarVideo(req.body);
  const v = await acharVideo(req.params.id);
  await db.execute("UPDATE videoaulas SET titulo = ?, url_video = ? WHERE id = ?", [d.titulo, d.url, v.id]);
  await auditar(req.usuario.id, "editar_videoaula", `id ${v.id}: ${d.titulo} ${d.url}`);
  res.json({ ok: true });
}));

/* A lista segue o id. Para reordenar, duas aulas trocam de conteúdo (sem mudar as tabelas) */
router.post("/videoaulas/:id/mover", master, rota(async (req, res) => {
  const { direcao } = validar(z.object({ direcao: z.enum(["cima", "baixo"]) }).strict(), req.body);
  const v = await acharVideo(req.params.id);
  await transacao(async (c) => {
    const [aulas] = await c.execute(
      "SELECT id, titulo, url_video, criado_por, criado_em FROM videoaulas WHERE topico_id = ? ORDER BY id FOR UPDATE",
      [v.topico_id]);
    const i = aulas.findIndex((a) => a.id === v.id);
    const outra = aulas[i + (direcao === "cima" ? -1 : 1)];
    if (i < 0 || !outra) return;
    for (const [destino, origem] of [[aulas[i], outra], [outra, aulas[i]]]) {
      await c.execute("UPDATE videoaulas SET titulo = ?, url_video = ?, criado_por = ?, criado_em = ? WHERE id = ?",
        [origem.titulo, origem.url_video, origem.criado_por, origem.criado_em, destino.id]);
    }
  });
  await auditar(req.usuario.id, "reordenar_videoaula", `id ${v.id} para ${direcao}`);
  res.json({ ok: true });
}));

router.delete("/videoaulas/:id", master, rota(async (req, res) => {
  const v = await acharVideo(req.params.id);
  await db.execute("DELETE FROM videoaulas WHERE id = ?", [v.id]);
  await auditar(req.usuario.id, "remover_videoaula", `id ${v.id}: ${v.titulo}`);
  res.json({ ok: true });
}));

module.exports = router;
