/* =========================================================
   EducaMais - MVP
   Organização deste arquivo:
   1. Dados (simulados)
   2. Armazenamento (localStorage)
   3. Funções de apoio
   4. Grade de matérias
   5. Área de estudo
   6. Busca
   7. Tema claro/escuro
   8. Inicialização
   ========================================================= */

"use strict";

/* ---------- 1. DADOS ----------
   Para adicionar matéria ou tópico, basta incluir um item aqui.
   Não mude o "id" de algo já criado: o progresso salvo usa esse valor.
   No futuro, esta lista pode vir de um backend (fetch de uma API). */
const materias = [
  {
    id: "portugues", nome: "Português", icone: "✍️",
    // Matérias com "categorias" agrupam os tópicos; as demais usam só "topicos"
    categorias: [
      { nome: "Compreensão, Interpretação e Linguagem", topicos: [
        { id: "compreensao-interpretacao", titulo: "Compreensão vs. Interpretação de textos", resumo: "Compreensão recupera o que está escrito no texto. Interpretação tira conclusões (inferências) que o texto permite, mas não diz diretamente." },
        { id: "tipologia", titulo: "Tipologia textual", resumo: "Os tipos são a forma de organização do texto: narrativo, descritivo, dissertativo (expositivo ou argumentativo) e injuntivo." },
        { id: "generos", titulo: "Gêneros textuais", resumo: "São textos com função social reconhecível, como notícia, crônica, carta, receita e edital. Um gênero pode misturar vários tipos textuais." },
        { id: "coesao-coerencia", titulo: "Coesão e Coerência textual", resumo: "Coesão é a ligação entre as partes do texto (pronomes, conjunções, sinônimos). Coerência é a lógica das ideias." },
        { id: "funcoes-linguagem", titulo: "Funções da linguagem", resumo: "Referencial (informação), emotiva (emissor), conativa (receptor), fática (canal), metalinguística (código) e poética (mensagem)." },
        { id: "variacao", titulo: "Variação linguística", resumo: "A língua varia conforme a região, a época, o grupo social e a situação de uso. A norma-padrão é uma das variedades." },
        { id: "reescrita", titulo: "Reescrita de frases e manutenção de sentido", resumo: "Ao reescrever, confira se o sentido e a correção gramatical se mantêm: conectivos, ordem das palavras, pontuação e tempos verbais podem mudá-los." },
      ] },
      { nome: "Fonologia e Ortografia", topicos: [
        { id: "encontros", titulo: "Encontros vocálicos, consonantais e dígrafos", resumo: "Vocálicos: ditongo, tritongo e hiato. Consonantal: consoantes juntas em que cada uma tem seu som (prato). Dígrafo: duas letras, um só som (chave, carro)." },
        { id: "separacao-silabica", titulo: "Separação silábica", resumo: "Separam-se rr, ss, sc, sç, xc e os hiatos. Não se separam ch, lh, nh, ditongos e tritongos." },
        { id: "acentuacao", titulo: "Acentuação gráfica", resumo: "Todas as proparoxítonas são acentuadas. Oxítonas terminadas em a, e, o (s), em e ens também. Paroxítonas levam acento, por exemplo, se terminadas em l, n, r, x, ps, i(s), u(s), ã, ão ou ditongo." },
        { id: "ortografia", titulo: "Ortografia oficial (S/Z/X/CH, porquês, mal/mau, mas/mais)", resumo: "Por que (pergunta ou \"pelo qual\"), por quê (fim de frase), porque (explicação), porquê (substantivo). Mal se opõe a bem; mau, a bom. Mas indica oposição; mais, quantidade." },
        { id: "hifen", titulo: "Emprego do hífen", resumo: "Com prefixos, usa-se hífen antes de h (anti-higiênico) e entre letras iguais (micro-ondas). Antes de r ou s após vogal, dobra-se a consoante (antirracismo). Há exceções, como co- e re- (coordenar, reeleger)." },
      ] },
      { nome: "Morfologia", topicos: [
        { id: "formacao-palavras", titulo: "Estrutura e formação de palavras", resumo: "Elementos: radical, afixos, desinências e vogal temática. Processos principais: derivação e composição." },
        { id: "substantivo", titulo: "Substantivo", resumo: "Nomeia seres, lugares, ações, sentimentos etc. Classifica-se em comum ou próprio, concreto ou abstrato, simples ou composto, primitivo ou derivado, além de coletivo." },
        { id: "artigo-numeral", titulo: "Artigo e Numeral", resumo: "O artigo define (o, a) ou indefine (um, uma) o substantivo. O numeral indica quantidade, ordem, múltiplo ou fração." },
        { id: "adjetivo", titulo: "Adjetivo", resumo: "Caracteriza o substantivo e concorda com ele. A locução adjetiva pode substituí-lo: amor de mãe = amor materno." },
        { id: "pronome", titulo: "Pronome e colocação pronominal", resumo: "Próclise (antes do verbo): com palavras atrativas, como não, que e quando. Mesóclise (no meio): futuro do presente ou do pretérito sem atração. Ênclise (depois): regra em início de frase na norma-padrão." },
        { id: "verbo", titulo: "Verbo (tempos, modos, vozes, conjugação)", resumo: "Modos: indicativo, subjuntivo e imperativo. Vozes: ativa, passiva e reflexiva. Conjugações: -ar, -er e -ir (pôr pertence à 2ª)." },
        { id: "adverbio", titulo: "Advérbio", resumo: "Modifica verbo, adjetivo, outro advérbio ou a frase inteira, indicando tempo, lugar, modo, intensidade, negação etc." },
        { id: "preposicao-conjuncao", titulo: "Preposição e Conjunção", resumo: "A preposição liga termos (de, em, para). A conjunção liga orações ou termos de mesma função e pode ser coordenativa ou subordinativa." },
        { id: "interjeicao", titulo: "Interjeição", resumo: "Expressa emoção, apelo ou reação: Ah!, Ufa!, Psiu!" },
      ] },
      { nome: "Sintaxe", topicos: [
        { id: "periodo-simples", titulo: "Período simples (termos da oração)", resumo: "Tem uma só oração. Analise sujeito, predicado, objetos, complemento nominal, agente da passiva, adjuntos, aposto e vocativo." },
        { id: "periodo-composto", titulo: "Período composto (coordenadas e subordinadas)", resumo: "Na coordenação, as orações são sintaticamente independentes. Na subordinação, uma exerce função na outra: substantiva, adjetiva ou adverbial." },
        { id: "concordancia", titulo: "Concordância Verbal e Nominal", resumo: "O verbo concorda com o sujeito; artigos, adjetivos e numerais concordam com o substantivo." },
        { id: "regencia", titulo: "Regência Nominal e Verbal", resumo: "Estuda a relação entre um termo e seu complemento e qual preposição ele exige. Ex.: \"assistir ao filme\" (ver) e \"ter amor a alguém\"." },
        { id: "crase", titulo: "Crase", resumo: "É a fusão da preposição \"a\" com o artigo \"a(s)\" ou com o \"a\" inicial de pronomes como \"aquele\". Ex.: \"Fui à escola\"." },
        { id: "pontuacao", titulo: "Pontuação", resumo: "Não se separa por vírgula o sujeito do verbo nem o verbo do complemento. A vírgula isola aposto, vocativo e termos deslocados." },
      ] },
      { nome: "Semântica e Estilística", topicos: [
        { id: "sinonimos", titulo: "Sinônimos, antônimos, homônimos e parônimos", resumo: "Sinônimos têm sentido próximo; antônimos, oposto. Homônimos têm som ou grafia iguais (cela/sela). Parônimos são parecidos (ratificar/retificar)." },
        { id: "denotacao", titulo: "Denotação e Conotação", resumo: "Denotação é o sentido literal; conotação, o figurado." },
        { id: "ambiguidade", titulo: "Ambiguidade e Polissemia", resumo: "Polissemia: uma palavra com vários sentidos relacionados. Ambiguidade: um enunciado que permite mais de uma leitura." },
        { id: "figuras", titulo: "Figuras de linguagem", resumo: "Exemplos: metáfora, comparação, metonímia, antítese, paradoxo, hipérbole, eufemismo, ironia e personificação." },
      ] },
    ]
  },
  {
    id: "matematica", nome: "Matemática", icone: "➗",
    topicos: [
      { id: "porcentagem", titulo: "Porcentagem", resumo: "É uma razão com denominador 100. Ex.: 15% de 200 = 0,15 × 200 = 30." },
      { id: "equacao1", titulo: "Equação do 1º grau", resumo: "Tem a forma ax + b = 0, com a ≠ 0. A solução é x = -b/a." },
      { id: "regra3", titulo: "Regra de três", resumo: "Encontra um valor desconhecido a partir de grandezas diretamente ou inversamente proporcionais." }
    ]
  },
  {
    id: "historia", nome: "História", icone: "🏛️",
    topicos: [
      { id: "colonia", titulo: "Brasil Colônia", resumo: "Período iniciado em 1500, marcado pela exploração do pau-brasil, pela economia açucareira, pela mineração e pelo trabalho escravizado." },
      { id: "revolucao-francesa", titulo: "Revolução Francesa", resumo: "Iniciada em 1789, derrubou o Antigo Regime e difundiu os ideais de liberdade, igualdade e fraternidade." },
      { id: "era-vargas", titulo: "Era Vargas", resumo: "De 1930 a 1945. Destacam-se o Estado Novo (1937-1945) e a CLT (1943)." }
    ]
  },
  {
    id: "ciencias", nome: "Ciências / Biologia", icone: "🧬",
    topicos: [
      { id: "celula", titulo: "Célula", resumo: "Unidade básica dos seres vivos. Procariontes não têm núcleo delimitado; eucariontes têm." },
      { id: "fotossintese", titulo: "Fotossíntese", resumo: "Processo em que plantas, algas e algumas bactérias usam energia da luz para produzir glicose a partir de gás carbônico e água, liberando oxigênio." },
      { id: "genetica", titulo: "Genética básica", resumo: "Estuda a hereditariedade. Genes são trechos de DNA e suas versões são chamadas de alelos." }
    ]
  },
  {
    id: "geografia", nome: "Geografia", icone: "🌎",
    topicos: [
      { id: "cartografia", titulo: "Cartografia e coordenadas", resumo: "Latitude mede a distância angular até o Equador; longitude, até o Meridiano de Greenwich." },
      { id: "climas", titulo: "Climas do Brasil", resumo: "Principais tipos: equatorial, tropical, semiárido, tropical de altitude, tropical atlântico e subtropical." },
      { id: "biomas", titulo: "Biomas brasileiros", resumo: "Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal." }
    ]
  },
  {
    id: "constitucional", nome: "Direito Constitucional", icone: "⚖️",
    topicos: [
      { id: "principios", titulo: "Princípios Fundamentais", resumo: "Arts. 1º a 4º da CF/88. Fundamentos: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político." },
      { id: "direitos", titulo: "Direitos e Garantias Fundamentais", resumo: "Título II da CF/88 (arts. 5º a 17): direitos individuais e coletivos, sociais, de nacionalidade, políticos e partidos políticos." },
      { id: "remedios", titulo: "Remédios Constitucionais", resumo: "Habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular." }
    ]
  }
];

/* Monta a lista completa "topicos" das matérias com categorias, para que
   contagem, progresso e busca funcionem igual em todas. */
materias.forEach((m) => {
  if (m.categorias) m.topicos = m.categorias.flatMap((c) => c.topicos);
});

/* ---------- 2. ARMAZENAMENTO ----------
   Todo o acesso ao localStorage passa por aqui. Ao criar um banco de
   dados, troque apenas estas duas funções (elas passarão a ser async). */
const CHAVE = "educamais:v1";

function carregarEstado() {
  const padrao = { concluidos: {}, anotacoes: {}, tema: null };
  try {
    return { ...padrao, ...JSON.parse(localStorage.getItem(CHAVE)) };
  } catch {
    return padrao; // armazenamento bloqueado ou dado inválido
  }
}

function salvarEstado() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    console.warn("Não foi possível salvar o progresso neste navegador.");
  }
}

const estado = carregarEstado();
let materiaAtual = null;

/* ---------- 3. FUNÇÕES DE APOIO ---------- */
const $ = (seletor) => document.querySelector(seletor);

/* Cria um elemento. Usa textContent, então o texto nunca vira HTML. */
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

const chaveTopico = (materia, topico) => `${materia.id}/${topico.id}`;

const contarConcluidos = (materia) =>
  materia.topicos.filter((t) => estado.concluidos[chaveTopico(materia, t)]).length;

/* Ignora acentos e maiúsculas: "regencia" encontra "Regência" */
const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- 4. GRADE DE MATÉRIAS ---------- */
function desenharGrade() {
  const grade = $("#grade-materias");
  grade.replaceChildren();

  materias.forEach((materia) => {
    const feitos = contarConcluidos(materia);
    const total = materia.topicos.length;
    const porcentagem = total ? Math.round((feitos / total) * 100) : 0;

    const card = criar("button", "card");
    card.type = "button";
    const barra = criar("span", "barra");
    const preenchimento = criar("span");
    preenchimento.style.width = `${porcentagem}%`;
    barra.append(preenchimento);

    card.append(
      criar("span", "card-icone", materia.icone),
      criar("span", "card-nome", materia.nome),
      criar("span", "card-info", `${total} tópicos · ${porcentagem}% concluído`),
      barra
    );
    card.addEventListener("click", () => abrirMateria(materia));
    grade.append(card);
  });

  const total = materias.reduce((soma, m) => soma + m.topicos.length, 0);
  const feitos = materias.reduce((soma, m) => soma + contarConcluidos(m), 0);
  $("#progresso-geral").textContent = `Você concluiu ${feitos} de ${total} tópicos.`;
}

/* ---------- 5. TELAS E ÁREA DE ESTUDO ---------- */

/* Mostra uma tela ("inicio" ou "materia") e oculta a outra */
function mostrarTela(nome) {
  $("#tela-inicio").classList.toggle("oculta", nome !== "inicio");
  $("#tela-materia").classList.toggle("oculta", nome !== "materia");
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* idTopico é opcional: usado pela busca para abrir um tópico específico */
function abrirMateria(materia, idTopico) {
  materiaAtual = materia;
  $("#titulo-materia").textContent = `${materia.icone} ${materia.nome}`;
  $("#filtro-topicos").value = "";
  $("#filtro-vazio").hidden = true;

  const montar = (topico) => criarTopico(materia, topico, topico.id === idTopico);
  const blocos = materia.categorias
    ? materia.categorias.map((categoria, indice) => {
        const secao = criar("details", "categoria");
        // Abre a categoria do tópico buscado; sem busca, abre a primeira
        secao.open = idTopico
          ? categoria.topicos.some((t) => t.id === idTopico)
          : indice === 0;

        const titulo = criar("summary", "", categoria.nome);
        titulo.append(criar("small"));
        const lista = criar("div", "lista-topicos");
        lista.append(...categoria.topicos.map(montar));
        secao.append(titulo, lista);
        return secao;
      })
    : materia.topicos.map(montar);

  $("#lista-topicos").replaceChildren(...blocos);
  atualizarProgressoMateria();
  mostrarTela("materia");

  if (idTopico) {
    const alvo = document.getElementById(`topico-${idTopico}`);
    alvo.scrollIntoView({ behavior: "instant" });
    alvo.querySelector("summary").focus({ preventScroll: true });
  } else {
    $("#titulo-materia").focus({ preventScroll: true });
  }
}

/* Filtra os tópicos da matéria aberta, em todas as categorias */
function filtrarTopicos() {
  const termo = normalizar($("#filtro-topicos").value.trim());
  let visiveis = 0;

  materiaAtual.topicos.forEach((topico) => {
    const combina = normalizar(`${topico.titulo} ${topico.resumo}`).includes(termo);
    document.getElementById(`topico-${topico.id}`).hidden = !combina;
    if (combina) visiveis++;
  });

  document.querySelectorAll(".categoria").forEach((secao) => {
    // Guarda como a seção estava antes do filtro, para restaurar depois
    if (termo && !secao.dataset.antes) secao.dataset.antes = secao.open ? "aberta" : "fechada";
    const temResultado = Boolean(secao.querySelector(".topico:not([hidden])"));
    secao.hidden = !temResultado;
    if (termo) {
      secao.open = temResultado;
    } else if (secao.dataset.antes) {
      secao.open = secao.dataset.antes === "aberta";
      delete secao.dataset.antes;
    }
  });

  $("#filtro-vazio").hidden = visiveis > 0;
}

function criarTopico(materia, topico, aberto) {
  const chave = chaveTopico(materia, topico);

  const bloco = criar("details", "topico");
  bloco.id = `topico-${topico.id}`;
  bloco.open = aberto;

  const corpo = criar("div", "topico-corpo");

  const rotulo = criar("label", "", "Meu resumo rápido (salvo automaticamente)");
  rotulo.htmlFor = `nota-${topico.id}`;

  const nota = criar("textarea");
  nota.id = `nota-${topico.id}`;
  nota.placeholder = "Escreva com suas palavras o que aprendeu...";
  nota.value = estado.anotacoes[chave] || "";
  nota.addEventListener("input", () => {
    estado.anotacoes[chave] = nota.value;
    salvarEstado();
  });

  const botao = criar("button", "botao");
  botao.type = "button";

  // Mantém o botão e o título de acordo com o estado salvo
  function atualizar() {
    const feito = Boolean(estado.concluidos[chave]);
    bloco.classList.toggle("concluido", feito);
    botao.setAttribute("aria-pressed", String(feito));
    botao.textContent = feito ? "✓ Concluído" : "Marcar como Concluído";
  }

  botao.addEventListener("click", () => {
    if (estado.concluidos[chave]) delete estado.concluidos[chave];
    else estado.concluidos[chave] = true;
    salvarEstado();
    atualizar();
    atualizarProgressoMateria();
    desenharGrade();
  });

  atualizar();
  corpo.append(criar("p", "", topico.resumo), rotulo, nota, botao);
  bloco.append(criar("summary", "", topico.titulo), corpo);
  return bloco;
}

/* Atualiza o texto, a barra da matéria e o contador de cada categoria */
function atualizarProgressoMateria() {
  const feitos = contarConcluidos(materiaAtual);
  const total = materiaAtual.topicos.length;
  $("#progresso-materia").textContent = `${feitos} de ${total} tópicos concluídos`;
  $("#barra-materia").style.width = `${Math.round((feitos / total) * 100)}%`;

  document.querySelectorAll(".categoria").forEach((secao, indice) => {
    const { topicos } = materiaAtual.categorias[indice];
    const prontos = contarConcluidos({ id: materiaAtual.id, topicos });
    secao.querySelector("summary small").textContent = `${prontos}/${topicos.length}`;
  });
}

function voltarAoInicio() {
  materiaAtual = null;
  desenharGrade();
  mostrarTela("inicio");
}

/* ---------- 6. BUSCA ---------- */
function buscar() {
  const lista = $("#resultados-busca");
  const termo = normalizar($("#campo-busca").value.trim());
  lista.replaceChildren();
  lista.hidden = !termo;
  if (!termo) return;

  materias.forEach((materia) => {
    materia.topicos.forEach((topico) => {
      const texto = normalizar(`${materia.nome} ${topico.titulo} ${topico.resumo}`);
      if (!texto.includes(termo)) return;

      const item = criar("li");
      const botao = criar("button", "", topico.titulo);
      botao.type = "button";
      botao.append(criar("small", "", materia.nome));
      botao.addEventListener("click", () => {
        $("#campo-busca").value = "";
        lista.hidden = true;
        abrirMateria(materia, topico.id);
      });
      item.append(botao);
      lista.append(item);
    });
  });

  if (!lista.children.length) {
    lista.append(criar("li", "vazio", "Nenhum conteúdo encontrado."));
  }
}

/* ---------- 7. TEMA CLARO/ESCURO ---------- */
function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  $("#botao-tema").textContent = tema === "escuro" ? "☀️" : "🌙";
}

function alternarTema() {
  estado.tema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  salvarEstado();
  aplicarTema(estado.tema);
}

/* ---------- 8. INICIALIZAÇÃO ---------- */
function iniciar() {
  // Sem escolha salva, segue a preferência do aparelho
  const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  aplicarTema(estado.tema || (prefereEscuro ? "escuro" : "claro"));
  desenharGrade();

  $("#botao-tema").addEventListener("click", alternarTema);
  $("#botao-voltar").addEventListener("click", voltarAoInicio);
  $("#logo").addEventListener("click", (e) => { e.preventDefault(); voltarAoInicio(); });
  $("#filtro-topicos").addEventListener("input", filtrarTopicos);
  $("#campo-busca").addEventListener("input", buscar);

  // Fecha os resultados com Esc ou clique fora da busca
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#resultados-busca").hidden = true;
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".busca")) $("#resultados-busca").hidden = true;
  });
}

iniciar();
