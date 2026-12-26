/* Carrega matérias e tópicos no banco. Pode rodar de novo: não sobrescreve o que já existe. */
const db = require("../server/db");
const { materias, conteudos: base } = require("./dados");
const conteudos = {
  ...base,
  ...require("./conteudos/portugues1"),
  ...require("./conteudos/portugues2"),
  ...require("./conteudos/outras")
};

async function idDe(sql, valores) {
  const [linhas] = await db.execute(sql, valores);
  return linhas[0].id;
}

async function topico(materiaId, categoriaId, materia, t) {
  const conteudo = conteudos[`${materia.id}/${t.id}`];
  await db.execute(
    `INSERT IGNORE INTO topicos (materia_id, categoria_id, slug, titulo, resumo, conteudo)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [materiaId, categoriaId, t.id, t.titulo, t.resumo, conteudo ? JSON.stringify(conteudo) : null]);
  // Tópico que já existia sem texto completo recebe o conteúdo; o que já tem não muda
  if (conteudo) {
    await db.execute("UPDATE topicos SET conteudo = ? WHERE materia_id = ? AND slug = ? AND conteudo IS NULL",
      [JSON.stringify(conteudo), materiaId, t.id]);
  }
}

async function carregarConteudo() {
  for (const m of materias) {
    await db.execute("INSERT IGNORE INTO materias (slug, nome, icone) VALUES (?, ?, ?)", [m.id, m.nome, m.icone]);
    const materiaId = await idDe("SELECT id FROM materias WHERE slug = ?", [m.id]);
    for (const c of m.categorias || []) {
      await db.execute("INSERT IGNORE INTO categorias (materia_id, nome) VALUES (?, ?)", [materiaId, c.nome]);
      const categoriaId = await idDe(
        "SELECT id FROM categorias WHERE materia_id = ? AND nome = ?", [materiaId, c.nome]);
      for (const t of c.topicos) await topico(materiaId, categoriaId, m, t);
    }
    for (const t of m.topicos || []) await topico(materiaId, null, m, t);
  }
  console.log("Conteúdo carregado.");
}

/* No servidor, carrega uma única vez: depois disso o banco é do master */
async function carregarUmaVez() {
  const [l] = await db.execute("SELECT valor FROM configuracoes WHERE chave = ?", ["conteudo_carregado"]);
  if (l[0]) return;
  await carregarConteudo();
  await db.execute("INSERT IGNORE INTO configuracoes (chave, valor) VALUES (?, ?)", ["conteudo_carregado", "1"]);
}

module.exports = carregarUmaVez;

/* Também continua funcionando como "npm run seed" */
if (require.main === module) {
  carregarConteudo().then(() => db.end()).catch((e) => { console.error(e.message); process.exit(1); });
}
