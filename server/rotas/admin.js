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

/* Altera hierarquia e/ou ativa/desativa */
router.patch("/usuarios/:id", rota(async (req, res) => {
  const alvo = validar(id, req.params.id);
  const d = validar(z.object({ role: papel.optional(), ativo: z.boolean().optional() }).strict(), req.body);
  // Impede que você se tranque para fora (e garante que sempre exista um master)
  if (alvo === req.usuario.id) throw erroHttp(400, "Você não pode alterar o próprio acesso.");

  const [l] = await db.execute("SELECT email, role, ativo FROM usuarios WHERE id = ?", [alvo]);
  if (!l[0]) throw erroHttp(404, "Usuário não encontrado.");
  const role = d.role ?? l[0].role;
  const ativo = d.ativo === undefined ? l[0].ativo : Number(d.ativo);
  await db.execute("UPDATE usuarios SET role = ?, ativo = ? WHERE id = ?", [role, ativo, alvo]);
  await db.execute("DELETE FROM sessoes WHERE usuario_id = ?", [alvo]); // força novo login
  await auditar(req.usuario.id, "alterar_usuario",
    `${l[0].email}: role ${l[0].role} -> ${role}, ativo ${l[0].ativo} -> ${ativo}`);
  res.json({ ok: true });
}));

router.put("/configuracoes", rota(async (req, res) => {
  const d = validar(z.object({ aluno_resumos: z.boolean() }).strict(), req.body);
  await db.execute(
    "INSERT INTO configuracoes (chave, valor) VALUES (?, ?) ON DUPLICATE KEY UPDATE valor = VALUES(valor)",
    ["aluno_resumos", d.aluno_resumos ? "1" : "0"]);
  await auditar(req.usuario.id, "configuracao", `aluno_resumos = ${d.aluno_resumos}`);
  res.json({ ok: true });
}));

router.get("/configuracoes", rota(async (req, res) => {
  const [l] = await db.execute("SELECT valor FROM configuracoes WHERE chave = ?", ["aluno_resumos"]);
  res.json({ aluno_resumos: l[0]?.valor === "1" });
}));

router.get("/auditoria", rota(async (req, res) => {
  const [l] = await db.execute(
    `SELECT a.acao, a.detalhe, a.criado_em, u.nome FROM auditoria a
     JOIN usuarios u ON u.id = a.usuario_id ORDER BY a.id DESC LIMIT 50`);
  res.json(l);
}));

module.exports = router;
