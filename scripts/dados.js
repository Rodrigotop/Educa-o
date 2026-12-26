// Conteúdo inicial carregado no banco por scripts/seed.js
module.exports = {
  "materias": [
    {
      "id": "portugues",
      "nome": "Português",
      "icone": "✍️",
      "categorias": [
        {
          "nome": "Compreensão, Interpretação e Linguagem",
          "topicos": [
            {
              "id": "compreensao-interpretacao",
              "titulo": "Compreensão vs. Interpretação de textos",
              "resumo": "Compreensão recupera o que está escrito no texto. Interpretação tira conclusões (inferências) que o texto permite, mas não diz diretamente."
            },
            {
              "id": "tipologia",
              "titulo": "Tipologia textual",
              "resumo": "Os tipos são a forma de organização do texto: narrativo, descritivo, dissertativo (expositivo ou argumentativo) e injuntivo."
            },
            {
              "id": "generos",
              "titulo": "Gêneros textuais",
              "resumo": "São textos com função social reconhecível, como notícia, crônica, carta, receita e edital. Um gênero pode misturar vários tipos textuais."
            },
            {
              "id": "coesao-coerencia",
              "titulo": "Coesão e Coerência textual",
              "resumo": "Coesão é a ligação entre as partes do texto (pronomes, conjunções, sinônimos). Coerência é a lógica das ideias."
            },
            {
              "id": "funcoes-linguagem",
              "titulo": "Funções da linguagem",
              "resumo": "Referencial (informação), emotiva (emissor), conativa (receptor), fática (canal), metalinguística (código) e poética (mensagem)."
            },
            {
              "id": "variacao",
              "titulo": "Variação linguística",
              "resumo": "A língua varia conforme a região, a época, o grupo social e a situação de uso. A norma-padrão é uma das variedades."
            },
            {
              "id": "reescrita",
              "titulo": "Reescrita de frases e manutenção de sentido",
              "resumo": "Ao reescrever, confira se o sentido e a correção gramatical se mantêm: conectivos, ordem das palavras, pontuação e tempos verbais podem mudá-los."
            }
          ]
        },
        {
          "nome": "Fonologia e Ortografia",
          "topicos": [
            {
              "id": "encontros",
              "titulo": "Encontros vocálicos, consonantais e dígrafos",
              "resumo": "Vocálicos: ditongo, tritongo e hiato. Consonantal: consoantes juntas em que cada uma tem seu som (prato). Dígrafo: duas letras, um só som (chave, carro)."
            },
            {
              "id": "separacao-silabica",
              "titulo": "Separação silábica",
              "resumo": "Separam-se rr, ss, sc, sç, xc e os hiatos. Não se separam ch, lh, nh, ditongos e tritongos."
            },
            {
              "id": "acentuacao",
              "titulo": "Acentuação gráfica",
              "resumo": "Todas as proparoxítonas são acentuadas. Oxítonas terminadas em a, e, o (s), em e ens também. Paroxítonas levam acento, por exemplo, se terminadas em l, n, r, x, ps, i(s), u(s), ã, ão ou ditongo."
            },
            {
              "id": "ortografia",
              "titulo": "Ortografia oficial (S/Z/X/CH, porquês, mal/mau, mas/mais)",
              "resumo": "Por que (pergunta ou \"pelo qual\"), por quê (fim de frase), porque (explicação), porquê (substantivo). Mal se opõe a bem; mau, a bom. Mas indica oposição; mais, quantidade."
            },
            {
              "id": "hifen",
              "titulo": "Emprego do hífen",
              "resumo": "Com prefixos, usa-se hífen antes de h (anti-higiênico) e entre letras iguais (micro-ondas). Antes de r ou s após vogal, dobra-se a consoante (antirracismo). Há exceções, como co- e re- (coordenar, reeleger)."
            }
          ]
        },
        {
          "nome": "Morfologia",
          "topicos": [
            {
              "id": "formacao-palavras",
              "titulo": "Estrutura e formação de palavras",
              "resumo": "Elementos: radical, afixos, desinências e vogal temática. Processos principais: derivação e composição."
            },
            {
              "id": "substantivo",
              "titulo": "Substantivo",
              "resumo": "Nomeia seres, lugares, ações, sentimentos etc. Classifica-se em comum ou próprio, concreto ou abstrato, simples ou composto, primitivo ou derivado, além de coletivo."
            },
            {
              "id": "artigo-numeral",
              "titulo": "Artigo e Numeral",
              "resumo": "O artigo define (o, a) ou indefine (um, uma) o substantivo. O numeral indica quantidade, ordem, múltiplo ou fração."
            },
            {
              "id": "adjetivo",
              "titulo": "Adjetivo",
              "resumo": "Caracteriza o substantivo e concorda com ele. A locução adjetiva pode substituí-lo: amor de mãe = amor materno."
            },
            {
              "id": "pronome",
              "titulo": "Pronome e colocação pronominal",
              "resumo": "Próclise (antes do verbo): com palavras atrativas, como não, que e quando. Mesóclise (no meio): futuro do presente ou do pretérito sem atração. Ênclise (depois): regra em início de frase na norma-padrão."
            },
            {
              "id": "verbo",
              "titulo": "Verbo (tempos, modos, vozes, conjugação)",
              "resumo": "Modos: indicativo, subjuntivo e imperativo. Vozes: ativa, passiva e reflexiva. Conjugações: -ar, -er e -ir (pôr pertence à 2ª)."
            },
            {
              "id": "adverbio",
              "titulo": "Advérbio",
              "resumo": "Modifica verbo, adjetivo, outro advérbio ou a frase inteira, indicando tempo, lugar, modo, intensidade, negação etc."
            },
            {
              "id": "preposicao-conjuncao",
              "titulo": "Preposição e Conjunção",
              "resumo": "A preposição liga termos (de, em, para). A conjunção liga orações ou termos de mesma função e pode ser coordenativa ou subordinativa."
            },
            {
              "id": "interjeicao",
              "titulo": "Interjeição",
              "resumo": "Expressa emoção, apelo ou reação: Ah!, Ufa!, Psiu!"
            }
          ]
        },
        {
          "nome": "Sintaxe",
          "topicos": [
            {
              "id": "periodo-simples",
              "titulo": "Período simples (termos da oração)",
              "resumo": "Tem uma só oração. Analise sujeito, predicado, objetos, complemento nominal, agente da passiva, adjuntos, aposto e vocativo."
            },
            {
              "id": "periodo-composto",
              "titulo": "Período composto (coordenadas e subordinadas)",
              "resumo": "Na coordenação, as orações são sintaticamente independentes. Na subordinação, uma exerce função na outra: substantiva, adjetiva ou adverbial."
            },
            {
              "id": "concordancia",
              "titulo": "Concordância Verbal e Nominal",
              "resumo": "O verbo concorda com o sujeito; artigos, adjetivos e numerais concordam com o substantivo."
            },
            {
              "id": "regencia",
              "titulo": "Regência Nominal e Verbal",
              "resumo": "Estuda a relação entre um termo e seu complemento e qual preposição ele exige. Ex.: \"assistir ao filme\" (ver) e \"ter amor a alguém\"."
            },
            {
              "id": "crase",
              "titulo": "Crase",
              "resumo": "É a fusão da preposição \"a\" com o artigo \"a(s)\" ou com o \"a\" inicial de pronomes como \"aquele\". Ex.: \"Fui à escola\"."
            },
            {
              "id": "pontuacao",
              "titulo": "Pontuação",
              "resumo": "Não se separa por vírgula o sujeito do verbo nem o verbo do complemento. A vírgula isola aposto, vocativo e termos deslocados."
            }
          ]
        },
        {
          "nome": "Semântica e Estilística",
          "topicos": [
            {
              "id": "sinonimos",
              "titulo": "Sinônimos, antônimos, homônimos e parônimos",
              "resumo": "Sinônimos têm sentido próximo; antônimos, oposto. Homônimos têm som ou grafia iguais (cela/sela). Parônimos são parecidos (ratificar/retificar)."
            },
            {
              "id": "denotacao",
              "titulo": "Denotação e Conotação",
              "resumo": "Denotação é o sentido literal; conotação, o figurado."
            },
            {
              "id": "ambiguidade",
              "titulo": "Ambiguidade e Polissemia",
              "resumo": "Polissemia: uma palavra com vários sentidos relacionados. Ambiguidade: um enunciado que permite mais de uma leitura."
            },
            {
              "id": "figuras",
              "titulo": "Figuras de linguagem",
              "resumo": "Exemplos: metáfora, comparação, metonímia, antítese, paradoxo, hipérbole, eufemismo, ironia e personificação."
            }
          ]
        }
      ]
    },
    {
      "id": "matematica",
      "nome": "Matemática",
      "icone": "➗",
      "topicos": [
        {
          "id": "porcentagem",
          "titulo": "Porcentagem",
          "resumo": "É uma razão com denominador 100. Ex.: 15% de 200 = 0,15 × 200 = 30."
        },
        {
          "id": "equacao1",
          "titulo": "Equação do 1º grau",
          "resumo": "Tem a forma ax + b = 0, com a ≠ 0. A solução é x = -b/a."
        },
        {
          "id": "regra3",
          "titulo": "Regra de três",
          "resumo": "Encontra um valor desconhecido a partir de grandezas diretamente ou inversamente proporcionais."
        }
      ]
    },
    {
      "id": "historia",
      "nome": "História",
      "icone": "🏛️",
      "topicos": [
        {
          "id": "colonia",
          "titulo": "Brasil Colônia",
          "resumo": "Período iniciado em 1500, marcado pela exploração do pau-brasil, pela economia açucareira, pela mineração e pelo trabalho escravizado."
        },
        {
          "id": "revolucao-francesa",
          "titulo": "Revolução Francesa",
          "resumo": "Iniciada em 1789, derrubou o Antigo Regime e difundiu os ideais de liberdade, igualdade e fraternidade."
        },
        {
          "id": "era-vargas",
          "titulo": "Era Vargas",
          "resumo": "De 1930 a 1945. Destacam-se o Estado Novo (1937-1945) e a CLT (1943)."
        }
      ]
    },
    {
      "id": "ciencias",
      "nome": "Ciências / Biologia",
      "icone": "🧬",
      "topicos": [
        {
          "id": "celula",
          "titulo": "Célula",
          "resumo": "Unidade básica dos seres vivos. Procariontes não têm núcleo delimitado; eucariontes têm."
        },
        {
          "id": "fotossintese",
          "titulo": "Fotossíntese",
          "resumo": "Processo em que plantas, algas e algumas bactérias usam energia da luz para produzir glicose a partir de gás carbônico e água, liberando oxigênio."
        },
        {
          "id": "genetica",
          "titulo": "Genética básica",
          "resumo": "Estuda a hereditariedade. Genes são trechos de DNA e suas versões são chamadas de alelos."
        }
      ]
    },
    {
      "id": "geografia",
      "nome": "Geografia",
      "icone": "🌎",
      "topicos": [
        {
          "id": "cartografia",
          "titulo": "Cartografia e coordenadas",
          "resumo": "Latitude mede a distância angular até o Equador; longitude, até o Meridiano de Greenwich."
        },
        {
          "id": "climas",
          "titulo": "Climas do Brasil",
          "resumo": "Principais tipos: equatorial, tropical, semiárido, tropical de altitude, tropical atlântico e subtropical."
        },
        {
          "id": "biomas",
          "titulo": "Biomas brasileiros",
          "resumo": "Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal."
        }
      ]
    },
    {
      "id": "constitucional",
      "nome": "Direito Constitucional",
      "icone": "⚖️",
      "topicos": [
        {
          "id": "principios",
          "titulo": "Princípios Fundamentais",
          "resumo": "Arts. 1º a 4º da CF/88. Fundamentos: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político."
        },
        {
          "id": "direitos",
          "titulo": "Direitos e Garantias Fundamentais",
          "resumo": "Título II da CF/88 (arts. 5º a 17): direitos individuais e coletivos, sociais, de nacionalidade, políticos e partidos políticos."
        },
        {
          "id": "remedios",
          "titulo": "Remédios Constitucionais",
          "resumo": "Habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular."
        }
      ]
    }
  ],
  "conteudos": {
    "portugues/compreensao-interpretacao": {
      "blocos": [
        {
          "titulo": "1. O que é Compreensão? (dentro do texto)",
          "texto": "É a análise objetiva do que está registrado no texto. O leitor localiza a informação tal como o autor a apresentou, ainda que a alternativa a diga com outras palavras.",
          "prova": "\"Segundo o texto...\", \"O autor afirma...\", \"De acordo com o texto...\""
        },
        {
          "titulo": "2. O que é Interpretação? (a partir do texto)",
          "texto": "É deduzir e tirar conclusões com base nas pistas do autor. A conclusão pode não estar escrita, mas precisa ser sustentada pelo texto.",
          "prova": "\"Depreende-se do texto...\", \"Infere-se que...\", \"O texto permite concluir que...\""
        }
      ],
      "atencao": "Cuidado com extrapolação (ir além das pistas), redução (ficar só em uma parte) e contradição (dizer o oposto do texto).",
      "macetes": {
        "tabela": [
          [
            "Comando de compreensão",
            "Comando de interpretação"
          ],
          [
            "\"Segundo o autor\", \"O texto afirma\"",
            "\"Depreende-se\", \"Infere-se\", \"O texto sugere\""
          ],
          [
            "Procure o que está explícito",
            "Procure o implícito sustentado por pistas"
          ]
        ],
        "erros": [
          [
            "Extrapolação",
            "Concluir algo sem base no texto, usando conhecimento de fora."
          ],
          [
            "Redução",
            "Tomar um detalhe como se fosse a ideia central."
          ],
          [
            "Contradição",
            "Afirmar o oposto do que o texto diz."
          ]
        ],
        "eliminacao": [
          "Leia o comando e veja se pede compreensão ou interpretação.",
          "Desconfie de \"sempre\", \"nunca\", \"apenas\" e \"todos\", mas confirme no texto antes de eliminar.",
          "Volte ao parágrafo citado para comprovar a resposta."
        ]
      }
    },
    "portugues/crase": {
      "blocos": [
        {
          "titulo": "1. O que é crase?",
          "texto": "É a fusão da preposição \"a\" com o artigo \"a(s)\" ou com o \"a\" inicial de \"aquele(s)\", \"aquela(s)\" e \"aquilo\". O acento grave marca essa fusão.",
          "prova": "\"O emprego do sinal indicativo de crase está correto em...\""
        },
        {
          "titulo": "2. Casos que sempre pedem atenção",
          "texto": "Há crase em horas determinadas (às 8h) e em locuções femininas como \"à noite\", \"às pressas\" e \"à medida que\".",
          "prova": "\"A supressão do acento grave manteria a correção gramatical?\""
        }
      ],
      "atencao": "Em regra, não há crase antes de palavra masculina, de verbo ou de pronomes como \"ela\" e \"você\".",
      "macetes": {
        "tabela": [
          [
            "Teste",
            "Resultado"
          ],
          [
            "Troque por palavra masculina e aparece \"ao\"",
            "Há crase: fui à feira / fui ao mercado"
          ],
          [
            "\"Voltei da\" (lugar)",
            "Há crase: vou à Bahia"
          ],
          [
            "\"Voltei de\" (lugar)",
            "Não há crase: vou a Roma"
          ]
        ],
        "erros": [
          [
            "Antes de verbo",
            "\"Começou a chover\" não tem crase."
          ],
          [
            "A no singular + plural",
            "\"Refiro-me a pessoas\" não tem crase."
          ],
          [
            "Palavras repetidas",
            "\"Cara a cara\" e \"dia a dia\" não têm crase."
          ]
        ],
        "eliminacao": [
          "Veja se o termo anterior exige a preposição \"a\".",
          "Veja se a palavra seguinte aceita o artigo \"a\".",
          "Só há crase, nesses casos, se as duas respostas forem sim."
        ]
      }
    }
  }
};
