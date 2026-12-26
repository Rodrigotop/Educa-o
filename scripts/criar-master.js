/* Cria o primeiro usuário master a partir de MASTER_NOME, MASTER_EMAIL e MASTER_SENHA */
const bcrypt = require("bcryptjs");
const db = require("../server/db");
const { z, validar, texto, email, senha } = require("../server/validacao");

(async () => {
  const d = validar(z.object({ nome: texto(100), email, senha }), {
    nome: process.env.MASTER_NOME, email: process.env.MASTER_EMAIL, senha: process.env.MASTER_SENHA
  });
  await db.execute("INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, 'master')",
    [d.nome, d.email, await bcrypt.hash(d.senha, 12)]);
  console.log("Master criado. Apague MASTER_SENHA do .env / das variáveis.");
  await db.end();
})().catch((e) => { console.error(e.message, "(a senha precisa de 10 a 72 caracteres)"); process.exit(1); });
