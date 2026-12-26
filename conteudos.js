/* =========================================================
   Conteúdo completo dos tópicos (abas "Resumo" e "Macetes").
   A chave é "id-da-materia/id-do-topico". Para completar um
   tópico, copie um bloco abaixo e troque os textos.
   Tópicos sem entrada mostram apenas o resumo curto.
   ========================================================= */
const conteudos = {
  "portugues/compreensao-interpretacao": {
    blocos: [
      { titulo: "1. O que é Compreensão? (dentro do texto)",
        texto: "É a análise objetiva do que está registrado no texto. O leitor localiza a informação tal como o autor a apresentou, ainda que a alternativa a diga com outras palavras.",
        prova: "\"Segundo o texto...\", \"O autor afirma...\", \"De acordo com o texto...\"" },
      { titulo: "2. O que é Interpretação? (a partir do texto)",
        texto: "É deduzir e tirar conclusões com base nas pistas do autor. A conclusão pode não estar escrita, mas precisa ser sustentada pelo texto.",
        prova: "\"Depreende-se do texto...\", \"Infere-se que...\", \"O texto permite concluir que...\"" }
    ],
    atencao: "Cuidado com extrapolação (ir além das pistas), redução (ficar só em uma parte) e contradição (dizer o oposto do texto).",
    macetes: {
      tabela: [
        ["Comando de compreensão", "Comando de interpretação"],
        ["\"Segundo o autor\", \"O texto afirma\"", "\"Depreende-se\", \"Infere-se\", \"O texto sugere\""],
        ["Procure o que está explícito", "Procure o implícito sustentado por pistas"]
      ],
      erros: [
        ["Extrapolação", "Concluir algo sem base no texto, usando conhecimento de fora."],
        ["Redução", "Tomar um detalhe como se fosse a ideia central."],
        ["Contradição", "Afirmar o oposto do que o texto diz."]
      ],
      eliminacao: [
        "Leia o comando e veja se pede compreensão ou interpretação.",
        "Desconfie de \"sempre\", \"nunca\", \"apenas\" e \"todos\", mas confirme no texto antes de eliminar.",
        "Volte ao parágrafo citado para comprovar a resposta."
      ]
    }
  },

  "portugues/crase": {
    blocos: [
      { titulo: "1. O que é crase?",
        texto: "É a fusão da preposição \"a\" com o artigo \"a(s)\" ou com o \"a\" inicial de \"aquele(s)\", \"aquela(s)\" e \"aquilo\". O acento grave marca essa fusão.",
        prova: "\"O emprego do sinal indicativo de crase está correto em...\"" },
      { titulo: "2. Casos que sempre pedem atenção",
        texto: "Há crase em horas determinadas (às 8h) e em locuções femininas como \"à noite\", \"às pressas\" e \"à medida que\".",
        prova: "\"A supressão do acento grave manteria a correção gramatical?\"" }
    ],
    atencao: "Em regra, não há crase antes de palavra masculina, de verbo ou de pronomes como \"ela\" e \"você\".",
    macetes: {
      tabela: [
        ["Teste", "Resultado"],
        ["Troque por palavra masculina e aparece \"ao\"", "Há crase: fui à feira / fui ao mercado"],
        ["\"Voltei da\" (lugar)", "Há crase: vou à Bahia"],
        ["\"Voltei de\" (lugar)", "Não há crase: vou a Roma"]
      ],
      erros: [
        ["Antes de verbo", "\"Começou a chover\" não tem crase."],
        ["A no singular + plural", "\"Refiro-me a pessoas\" não tem crase."],
        ["Palavras repetidas", "\"Cara a cara\" e \"dia a dia\" não têm crase."]
      ],
      eliminacao: [
        "Veja se o termo anterior exige a preposição \"a\".",
        "Veja se a palavra seguinte aceita o artigo \"a\".",
        "Só há crase, nesses casos, se as duas respostas forem sim."
      ]
    }
  }
};
