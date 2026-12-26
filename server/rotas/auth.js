const router = require("express").Router();
const bcrypt = require("bcryptjs");
const rateLimit = require("express-rate-limit");
const db = require("../db");
const auth = require("../auth");
const { z, rota, validar, erroHttp, texto, email, senha } = require("../validacao");

/* No máximo 10 tentativas erradas a cada 15 minutos por IP */
const limiteLogin = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true,
  message: { erro: "Muitas tentativas. Aguarde alguns minutos." }
});

/* Usado quando o e-mail não existe, para o tempo de resposta ser parecido */
const HASH_FALSO = bcrypt.hashSync("senha-inexistente", 12);

router.post("/login", limiteLogin, rota(async (req, res) => {
  const dados = validar(z.object({ email, senha: z.string().min(1).max(72) }).strict(), req.body);
  const [linhas] = await db.execute(
    "SELECT id, senha_hash, ativo FROM usuarios WHERE email = ?", [dados.email]);
  const usuario = linhas[0];
  const confere = await bcrypt.compare(dados.senha, usuario?.senha_hash || HASH_FALSO);
  if (!usuario || !confere || !usuario.ativo) throw erroHttp(401, "E-mail ou senha incorretos.");
  await auth.apagarSessao(req);
  await auth.criarSessao(res, usuario.id);
  res.json({ ok: true });
}));

/* Cadastro público: no máximo 10 pedidos por hora por IP */
const limiteCadastro = rateLimit({
  windowMs: 60 * 60 * 1000, limit: 10,
  message: { erro: "Muitos cadastros. Aguarde um pouco e tente de novo." }
});

router.post("/cadastro", limiteCadastro, rota(async (req, res) => {
  // .strict() recusa "role": quem se cadastra sozinho é sempre aluno
  const d = validar(z.object({ nome: texto(100), email, senha }).strict(), req.body);
  let novo;
  try {
    [novo] = await db.execute("INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, 'aluno')",
      [d.nome, d.email, await bcrypt.hash(d.senha, 12)]);
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") throw erroHttp(409, "Já existe uma conta com esse e-mail.");
    throw erro;
  }
  await auth.apagarSessao(req);
  await auth.criarSessao(res, novo.insertId);
  res.status(201).json({ ok: true });
}));

router.post("/logout", rota(async (req, res) => {
  await auth.encerrarSessao(req, res);
  res.json({ ok: true });
}));

router.get("/eu", auth.exigirLogin, rota(async (req, res) => {
  res.json({ ...req.usuario, podeEstudar: await auth.podeEstudar(req.usuario) });
}));

module.exports = router;
