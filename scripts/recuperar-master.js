/* Se MASTER_EMAIL e MASTER_SENHA existirem ao iniciar, cria essa conta como master
   ou redefine a senha dela. Depois de entrar, apague MASTER_SENHA das variáveis. */
const bcrypt = require("bcryptjs");
const db = require("../server/db");
const { z, texto, email, senha } = require("../server/validacao");

module.exports = async function recuperarMaster() {
  const { MASTER_NOME, MASTER_EMAIL, MASTER_SENHA } = process.env;
  if (!MASTER_EMAIL || !MASTER_SENHA) return;
  const r = z.object({ nome: texto(100), email, senha }).safeParse(
    { nome: MASTER_NOME || "Master", email: MASTER_EMAIL, senha: MASTER_SENHA });
  if (!r.success) {
    console.error("Master não alterado: confira MASTER_EMAIL e use MASTER_SENHA de 10 a 72 caracteres.");
    return;
  }
  const d = r.data;
  await db.execute(
    `INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, 'master')
     ON DUPLICATE KEY UPDATE senha_hash = VALUES(senha_hash), role = 'master', ativo = 1`,
    [d.nome, d.email, await bcrypt.hash(d.senha, 12)]);
  console.log("Master pronto. Agora apague MASTER_SENHA das variáveis.");
};
