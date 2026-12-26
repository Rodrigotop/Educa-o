/* Painel do master. Todas as rotas daqui passam por exigirMaster (ver app.js). */
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const db = require("../db");
const { auditar } = require("../auth");
const { z, rota, validar, erroHttp, id, texto, email, senha } = require("../validacao");

const papel = z.enum(["master", "aluno"]);

router.get("/usuarios", rota(async (req, res) => {
  const [l] = await db.execute("SELECT id, nome, email, role, ativo, criado_em FROM usuarios ORDER BY id");
  res.json(l);
}));

router.post("/usuarios", rota(async (req, res) => {
  const d = validar(z.object({ nome: texto(100), email, senha, role: papel }).strict(), req.body);
  await db.execute("INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, ?)",
    [d.nome, d.email, await bcrypt.hash(d.senha, 12), d.role]);
  await auditar(req.usuario.id, "criar_usuario", `${d.email} (${d.role})`);
  res.status(201).json({ ok: true });
}));

/* Altera hierarquia e/ou ativa/desativa. Sempre sobra pelo menos um master ativo. */
router.patch("/usuarios/:id", rota(async (req, res) => {
  const alvo = validar(id, req.params.id);
  const d = validar(z.object({ role: papel.optional(), ativo: z.boolean().optional() }).strict(), req.body);
  const conexao = await db.getConnection();
  let detalhe;
  try {
    await conexao.beginTransaction();
    // FOR UPDATE: dois masters não conseguem se rebaixar ao mesmo tempo
    const [masters] = await conexao.execute("SELECT id FROM usuarios WHERE role = 'master' AND ativo = 1 FOR UPDATE");
    const [l] = await conexao.execute("SELECT email, role, ativo FROM usuarios WHERE id = ?", [alvo]);
    if (!l[0]) throw erroHttp(404, "Usuário não encontrado.");
    const role = d.role ?? l[0].role;
    const ativo = d.ativo === undefined ? l[0].ativo : Number(d.ativo);
    const deixaDeSerMaster = l[0].role === "master" && l[0].ativo && (role !== "master" || !ativo);
    if (deixaDeSerMaster && masters.length <= 1) throw erroHttp(400, "Este é o último master ativo.");
    await conexao.execute("UPDATE usuarios SET role = ?, ativo = ? WHERE id = ?", [role, ativo, alvo]);
    await conexao.execute("DELETE FROM sessoes WHERE usuario_id = ?", [alvo]); // força novo login
    await conexao.commit();
    detalhe = `${l[0].email}: role ${l[0].role} -> ${role}, ativo ${l[0].ativo} -> ${ativo}`;
  } catch (erro) {
    await conexao.rollback();
    throw erro;
  } finally {
    conexao.release();
  }
  await auditar(req.usuario.id, "alterar_usuario", detalhe);
  res.json({ ok: true });
}));

router.get("/auditoria", rota(async (req, res) => {
  const [l] = await db.execute(
    `SELECT a.acao, a.detalhe, a.criado_em, u.nome FROM auditoria a
     JOIN usuarios u ON u.id = a.usuario_id ORDER BY a.id DESC LIMIT 50`);
  res.json(l);
}));

module.exports = router;
