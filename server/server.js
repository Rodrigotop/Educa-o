const app = require("./app");
const carregarConteudo = require("../scripts/seed");
const recuperarMaster = require("../scripts/recuperar-master");
const porta = process.env.PORT || 3000;
app.listen(porta, () => console.log(`EducaMais em http://localhost:${porta}`));

/* Completa matérias e tópicos que faltarem (INSERT IGNORE: não apaga nem sobrescreve) */
carregarConteudo().catch((e) => console.error("Falha ao carregar o conteúdo:", e.code || e.message));

recuperarMaster().catch((e) => console.error("Falha ao preparar o master:", e.code || e.message));
