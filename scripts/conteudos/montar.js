/* Converte o formato curto ("a|b|c") no formato que o site usa */
const partes = (s) => s.split("|");

module.exports = (blocos, atencao, tabela, erros, eliminacao) => ({
  blocos: blocos.map((b, i) => {
    const [titulo, texto, prova] = partes(b);
    return { titulo: `${i + 1}. ${titulo}`, texto, ...(prova && { prova }) };
  }),
  atencao,
  macetes: { tabela: tabela.map(partes), erros: erros.map(partes), eliminacao }
});
