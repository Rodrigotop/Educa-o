/* =========================================================
   EducaMais - MVP
   1. Dados          2. Armazenamento   3. Apoio
   4. Navegação      5. Tela inicial    6. Tela da matéria
   7. Tela do tópico 8. Busca           9. Tema
   10. Inicialização
   Os textos completos dos tópicos ficam em conteudos.js.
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
   Textos, status e links ficam no localStorage. Imagens e vídeos do
   computador ficam no IndexedDB, que aceita arquivos grandes.
   Ao criar o backend, troque apenas as funções desta seção. */
const CHAVE = "educamais:v1"; // mesma chave: o progresso antigo continua valendo

function carregarEstado() {
  const padrao = { concluidos: {}, revisar: {}, anotacoes: {}, videos: {}, tema: null };
  try {
    return { ...padrao, ...JSON.parse(localStorage.getItem(CHAVE)) };
  } catch {
    return padrao; // armazenamento bloqueado ou dado inválido
  }
}

/* Retorna false quando o navegador não consegue salvar */
function salvarEstado() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
    return true;
  } catch {
    return false;
  }
}

const estado = carregarEstado();

let promessaBanco;
function abrirBanco() {
  promessaBanco ??= new Promise((ok, erro) => {
    const pedido = indexedDB.open("educamais", 1);
    pedido.onupgradeneeded = () => {
      const loja = pedido.result.createObjectStore("anexos", { keyPath: "id", autoIncrement: true });
      loja.createIndex("chave", "chave"); // chave = "materia/topico"
    };
    pedido.onsuccess = () => ok(pedido.result);
    pedido.onerror = () => erro(pedido.error);
  });
  return promessaBanco;
}

/* Executa uma operação na loja de anexos e espera a transação terminar */
async function transacao(modo, operacao) {
  const banco = await abrirBanco();
  return new Promise((ok, erro) => {
    const t = banco.transaction("anexos", modo);
    const pedido = operacao(t.objectStore("anexos"));
    t.oncomplete = () => ok(pedido.result);
    t.onerror = t.onabort = () => erro(t.error);
  });
}

const anexos = {
  listar: async (chave, tipo) =>
    (await transacao("readonly", (loja) => loja.index("chave").getAll(chave)))
      .filter((a) => a.tipo === tipo),
  adicionar: (chave, tipo, arquivo) =>
    transacao("readwrite", (loja) => loja.add({ chave, tipo, nome: arquivo.name, arquivo })),
  remover: (id) => transacao("readwrite", (loja) => loja.delete(id))
};

/* ---------- 3. FUNÇÕES DE APOIO ---------- */
const $ = (seletor) => document.querySelector(seletor);

/* Cria um elemento. Usa textContent, então o texto nunca vira HTML. */
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function criarBotao(texto, classe, aoClicar) {
  const botao = criar("button", classe, texto);
  botao.type = "button";
  botao.addEventListener("click", aoClicar);
  return botao;
}

const chaveTopico = (materia, topico) => `${materia.id}/${topico.id}`;
const rota = (materia, topico) => `#/${materia.id}${topico ? `/${topico.id}` : ""}`;

const statusDe = (chave) =>
  estado.concluidos[chave] ? "concluido" : estado.revisar[chave] ? "revisar" : "pendente";

const contarConcluidos = (materiaId, topicos) =>
  topicos.filter((t) => estado.concluidos[`${materiaId}/${t.id}`]).length;

const porcentagem = (parte, total) => (total ? Math.round((parte / total) * 100) : 0);

/* Ignora acentos e maiúsculas: "regencia" encontra "Regência" */
const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

let materiaAtual = null;
let topicoAtual = null;
let chaveAtual = null;

/* ---------- 4. NAVEGAÇÃO ----------
   O endereço guarda a tela aberta (#/portugues/crase). Assim o botão
   "voltar" do celular e do navegador funciona. */
function mostrarTela(nome) {
  ["inicio", "materia", "topico"].forEach((tela) =>
    $(`#tela-${tela}`).classList.toggle("oculta", tela !== nome));
  window.scrollTo({ top: 0, behavior: "instant" });
}

function irPara(endereco) {
  if (location.hash === endereco) desenharRota();
  else location.hash = endereco;
}

function desenharRota() {
  const [, idMateria, idTopico] = location.hash.split("/");
  const materia = materias.find((m) => m.id === idMateria);
  const topico = materia?.topicos.find((t) => t.id === idTopico);

  limparTopico(); // para vídeos e libera imagens da tela anterior
  materiaAtual = materia || null;

  if (topico) abrirTopico(materia, topico);
  else if (materia) abrirMateria(materia);
  else {
    desenharGrade();
    mostrarTela("inicio");
  }
}

/* ---------- 5. TELA INICIAL ---------- */
function desenharGrade() {
  const grade = $("#grade-materias");
  grade.replaceChildren();

  materias.forEach((materia) => {
    const total = materia.topicos.length;
    const pct = porcentagem(contarConcluidos(materia.id, materia.topicos), total);

    const card = criarBotao("", "card", () => irPara(rota(materia)));
    const barra = criar("span", "barra");
    const preenchimento = criar("span");
    preenchimento.style.width = `${pct}%`;
    barra.append(preenchimento);

    card.append(
      criar("span", "card-icone", materia.icone),
      criar("span", "card-nome", materia.nome),
      criar("span", "card-info", `${total} tópicos · ${pct}% concluído`),
      barra
    );
    grade.append(card);
  });

  const total = materias.reduce((soma, m) => soma + m.topicos.length, 0);
  const feitos = materias.reduce((soma, m) => soma + contarConcluidos(m.id, m.topicos), 0);
  $("#progresso-geral").textContent = `Você concluiu ${feitos} de ${total} tópicos.`;
}

/* ---------- 6. TELA DA MATÉRIA (lista de tópicos) ---------- */
function abrirMateria(materia) {
  $("#titulo-materia").textContent = `${materia.icone} ${materia.nome}`;
  $("#filtro-topicos").value = "";
  $("#filtro-vazio").hidden = true;

  const montar = (topico) => {
    const status = statusDe(chaveTopico(materia, topico));
    const linha = criarBotao("", "topico", () => irPara(rota(materia, topico)));
    linha.id = `topico-${topico.id}`;
    linha.append(
      criar("span", "", topico.titulo),
      criar("span", `selo ${status}`, NOMES_STATUS[status])
    );
    return linha;
  };

  const blocos = materia.categorias
    ? materia.categorias.map((categoria, indice) => {
        const secao = criar("details", "categoria");
        secao.open = indice === 0;
        const titulo = criar("summary", "", categoria.nome);
        const prontos = contarConcluidos(materia.id, categoria.topicos);
        titulo.append(criar("small", "", `${prontos}/${categoria.topicos.length}`));
        const lista = criar("div", "lista-topicos");
        lista.append(...categoria.topicos.map(montar));
        secao.append(titulo, lista);
        return secao;
      })
    : materia.topicos.map(montar);

  $("#lista-topicos").replaceChildren(...blocos);

  const feitos = contarConcluidos(materia.id, materia.topicos);
  const total = materia.topicos.length;
  $("#progresso-materia").textContent = `${feitos} de ${total} tópicos concluídos`;
  $("#barra-materia").style.width = `${porcentagem(feitos, total)}%`;
  mostrarTela("materia");
  $("#titulo-materia").focus({ preventScroll: true });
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

/* ---------- 7. TELA DO TÓPICO ---------- */
const NOMES_STATUS = { pendente: "Pendente", revisar: "Revisar", concluido: "Concluído" };

function abrirTopico(materia, topico) {
  topicoAtual = topico;
  chaveAtual = chaveTopico(materia, topico);
  const categoria = materia.categorias?.find((c) => c.topicos.includes(topico));

  // Breadcrumb: Matéria > Categoria > Tópico
  const link = criar("a", "", materia.nome);
  link.href = rota(materia);
  const itens = [link, categoria?.nome, topico.titulo].filter(Boolean).map((item) => {
    const li = criar("li");
    li.append(item);
    return li;
  });
  $("#breadcrumb").replaceChildren(...itens);
  $("#titulo-topico").textContent = topico.titulo;

  $("#nota").value = estado.anotacoes[chaveAtual] || "";
  $("#aviso-salvo").textContent = "✓ Salvo automaticamente";
  atualizarStatus();
  desenharResumo(topico);
  desenharMacetes(topico);
  trocarAba("resumo");
  mostrarTela("topico");
  $("#titulo-topico").focus({ preventScroll: true });

  desenharPrints();
  desenharAulas();
}

function limparTopico() {
  $("#player").replaceChildren();
  $("#galeria").replaceChildren();
  $("#lista-aulas").replaceChildren();
  $("#aviso-video").textContent = $("#aviso-print").textContent = "";
  liberarURLs(urlsPrints);
  liberarURLs(urlsVideos);
  topicoAtual = chaveAtual = null;
}

/* Status: Pendente, Revisar ou Concluído */
function definirStatus(status) {
  delete estado.concluidos[chaveAtual];
  delete estado.revisar[chaveAtual];
  if (status === "concluido") estado.concluidos[chaveAtual] = true;
  if (status === "revisar") estado.revisar[chaveAtual] = true;
  salvarEstado();
  atualizarStatus();
}

function atualizarStatus() {
  const atual = statusDe(chaveAtual);
  document.querySelectorAll("[data-status]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.status === atual)));
  const botao = $("#botao-concluir");
  botao.setAttribute("aria-pressed", String(atual === "concluido"));
  botao.textContent = atual === "concluido" ? "✓ Concluído" : "Marcar como Concluído";
}

const ACOES_ABA = {
  resumo: "⤓ Baixar PDF",
  macetes: "🖨 Imprimir Macetes",
  prints: "⤓ Baixar Todos os Esquemas",
  video: "🖨 Imprimir anotações"
};
let abaAtual = "resumo";

function acaoLateral() {
  if (abaAtual !== "prints") return window.print();
  const links = document.querySelectorAll("#galeria a[download]");
  if (!links.length) $("#aviso-print").textContent = "Nenhum esquema para baixar ainda.";
  links.forEach((link) => link.click());
}

function trocarAba(nome) {
  abaAtual = nome;
  $("#botao-imprimir").textContent = ACOES_ABA[nome];
  document.querySelectorAll("[data-aba]").forEach((aba) => {
    const ativa = aba.dataset.aba === nome;
    aba.setAttribute("aria-selected", String(ativa));
    aba.tabIndex = ativa ? 0 : -1;
    $(`#painel-${aba.dataset.aba}`).hidden = !ativa;
  });
}

/* Blocos reutilizados pelas abas */
function criarCaixa(titulo, classe = "caixa") {
  const caixa = criar("article", classe);
  caixa.append(criar("h3", "", titulo));
  return caixa;
}

function criarLista(tag, itens, classe) {
  const lista = criar(tag, classe);
  lista.append(...itens.map((item) => criar("li", "", item)));
  return lista;
}

/* Aba 1: Resumo Completo (textos em conteudos.js) */
function desenharResumo(topico) {
  const conteudo = conteudos[chaveAtual];
  if (!conteudo) {
    const caixa = criarCaixa("Conceito direto");
    caixa.append(
      criar("p", "", topico.resumo),
      criar("p", "texto-suave", "Resumo completo em construção. Use o bloco de notas para complementar.")
    );
    $("#painel-resumo").replaceChildren(caixa);
    return;
  }

  const blocos = conteudo.blocos.map((bloco) => {
    const caixa = criarCaixa(bloco.titulo);
    caixa.append(criar("p", "", bloco.texto));
    if (bloco.prova) {
      const prova = criar("p", "na-prova");
      prova.append(criar("strong", "", "Como aparece na prova: "), bloco.prova);
      caixa.append(prova);
    }
    return caixa;
  });
  const atencao = criar("aside", "atencao");
  atencao.append(criar("strong", "", "⚠️ Atenção para concursos: "), conteudo.atencao);
  $("#painel-resumo").replaceChildren(...blocos, atencao);
}

/* Aba 2: Macetes & Pegadinhas */
function desenharMacetes() {
  const macetes = conteudos[chaveAtual]?.macetes;
  if (!macetes) {
    $("#painel-macetes").replaceChildren(
      criar("p", "vazio-aba", "Os macetes deste tópico ainda serão adicionados."));
    return;
  }

  const regra = criarCaixa("🔥 Regra de ouro");
  const cabecalho = criar("div", "painel-topo");
  cabecalho.append(criar("h3", "", "💡 Macetes & Pegadinhas para Concurso"));
  const tabela = criar("table");
  macetes.tabela.forEach((linha, i) => {
    const tr = criar("tr");
    tr.append(...linha.map((celula) => criar(i === 0 ? "th" : "td", "", celula)));
    tabela.append(tr);
  });
  regra.append(tabela);

  const erros = criarCaixa("⚠️ Erros clássicos de prova");
  const cards = criar("div", "erros");
  macetes.erros.forEach(([nome, texto]) => {
    const card = criar("div", "erro");
    card.append(criar("strong", "", nome), criar("p", "", texto));
    cards.append(card);
  });
  erros.append(cards);

  const tecnica = criarCaixa("📝 Técnica de eliminação");
  tecnica.append(criarLista("ol", macetes.eliminacao));

  $("#painel-macetes").replaceChildren(cabecalho, regra, erros, tecnica);
}

/* Aba 3: Prints & Esquemas */
const urlsPrints = [];
const urlsVideos = [];
const liberarURLs = (lista) => lista.splice(0).forEach((url) => URL.revokeObjectURL(url));
const TIPOS_IMAGEM = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const LIMITE_IMAGEM = 10 * 1024 * 1024;   // 10 MB
const LIMITE_VIDEO = 200 * 1024 * 1024;   // 200 MB

async function desenharPrints() {
  const chave = chaveAtual;
  let lista;
  try {
    lista = await anexos.listar(chave, "imagem");
  } catch {
    $("#aviso-print").textContent = "Este navegador não permite salvar arquivos (modo anônimo?).";
    return;
  }
  if (chave !== chaveAtual) return; // o usuário já mudou de tela

  liberarURLs(urlsPrints);
  $("#galeria").replaceChildren(...lista.map((item) => {
    const url = URL.createObjectURL(item.arquivo);
    urlsPrints.push(url);

    const figura = criar("figure", "print");
    const imagem = criar("img");
    imagem.src = url;
    imagem.alt = item.nome;
    const ampliar = criarBotao("", "print-imagem", () => abrirTelaCheia(url, item.nome));
    ampliar.setAttribute("aria-label", `Ver ${item.nome} em tela cheia`);
    ampliar.append(imagem);

    const baixar = criar("a", "botao", "Baixar");
    baixar.href = url;
    baixar.download = item.nome;

    const acoes = criar("div", "acoes");
    acoes.append(
      criarBotao("Tela cheia", "botao", () => abrirTelaCheia(url, item.nome)),
      baixar,
      criarBotao("Remover", "botao perigo", async () => {
        if (!confirm(`Remover "${item.nome}"?`)) return;
        await anexos.remover(item.id);
        desenharPrints();
      })
    );
    figura.append(ampliar, criar("figcaption", "", item.nome), acoes);
    return figura;
  }), criarBotao("+ Enviar nova imagem ou print de anotação (PNG, JPG)", "novo-print",
    () => $("#campo-print").click()));
}

function abrirTelaCheia(url, nome) {
  $("#imagem-cheia").src = url;
  $("#imagem-cheia").alt = nome;
  $("#tela-cheia").showModal();
}

/* Valida e grava os arquivos escolhidos (imagem ou vídeo) */
async function anexarArquivos(campo, tipo, aviso, redesenhar) {
  const chave = chaveAtual;
  const arquivos = [...campo.files];
  campo.value = "";
  const limite = tipo === "imagem" ? LIMITE_IMAGEM : LIMITE_VIDEO;
  const aceita = (a) => (tipo === "imagem" ? TIPOS_IMAGEM : ["video/mp4", "video/webm"]).includes(a.type);
  const recusados = [];

  for (const arquivo of arquivos) {
    if (!aceita(arquivo) || arquivo.size > limite) {
      recusados.push(arquivo.name);
      continue;
    }
    try {
      await anexos.adicionar(chave, tipo, arquivo);
    } catch {
      recusados.push(arquivo.name);
    }
  }
  if (chave !== chaveAtual) return;
  $(aviso).textContent = recusados.length
    ? `Não foi possível anexar: ${recusados.join(", ")} (formato, tamanho ou espaço).`
    : "";
  redesenhar();
}

/* Aba 4: Videoaula */

/* Converte um link em endereço de player. Só aceita YouTube, Vimeo e Drive. */
function linkParaPlayer(texto) {
  let url;
  try { url = new URL(texto); } catch { return null; }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const site = url.hostname.replace(/^(www|m)\./, "");
  const partes = url.pathname.split("/").filter(Boolean);
  const valido = (id) => /^[\w-]+$/.test(id || "");

  if (site === "youtu.be" || site === "youtube.com") {
    const id = site === "youtu.be" ? partes[0]
      : ["shorts", "embed", "live"].includes(partes[0]) ? partes[1]
      : url.searchParams.get("v");
    return valido(id) ? { origem: "YouTube", src: `https://www.youtube-nocookie.com/embed/${id}` } : null;
  }
  if (site === "vimeo.com" || site === "player.vimeo.com") {
    const i = partes.findIndex((p) => /^\d+$/.test(p));
    if (i < 0) return null;
    // Vídeos não listados têm um código extra depois do número
    const codigo = url.searchParams.get("h") || partes[i + 1];
    return { origem: "Vimeo", src: `https://player.vimeo.com/video/${partes[i]}${valido(codigo) ? `?h=${codigo}` : ""}` };
  }
  if (site === "drive.google.com") {
    const id = partes[0] === "file" && partes[1] === "d" ? partes[2] : url.searchParams.get("id");
    return valido(id) ? { origem: "Drive", src: `https://drive.google.com/file/d/${id}/preview` } : null;
  }
  return null;
}

function tocar(aula, linha) {
  let player;
  if (aula.arquivo) {
    liberarURLs(urlsVideos);
    player = criar("video");
    player.controls = true;
    player.src = URL.createObjectURL(aula.arquivo);
    urlsVideos.push(player.src);
  } else {
    const dados = linkParaPlayer(aula.url);
    if (!dados) return;
    player = criar("iframe");
    player.src = dados.src;
    player.title = aula.titulo;
    player.allow = "fullscreen; encrypted-media; picture-in-picture";
    player.referrerPolicy = "strict-origin-when-cross-origin";
  }
  $("#player").replaceChildren(player, criar("p", "texto-suave", `Assistindo: ${aula.titulo}`));
  document.querySelectorAll(".aula").forEach((a) => {
    a.classList.toggle("ativa", a === linha);
    a.querySelector(".estado").textContent = a === linha ? "Assistindo" : "Assistir";
  });
}

async function desenharAulas() {
  const chave = chaveAtual;
  let arquivos = [];
  try {
    arquivos = await anexos.listar(chave, "video");
  } catch { /* sem IndexedDB: mostra apenas os links */ }
  if (chave !== chaveAtual) return;

  const links = estado.videos[chave] || [];
  const aulas = [
    ...links.map((v) => ({ ...v, origem: linkParaPlayer(v.url)?.origem })),
    ...arquivos.map((a) => ({ id: a.id, titulo: a.nome, arquivo: a.arquivo, origem: "Arquivo" }))
  ];

  $("#player").replaceChildren(criar("p", "vazio-aba",
    aulas.length ? "" : "Nenhuma aula anexada a este tópico ainda."));

  const linhas = aulas.map((aula) => {
    const linha = criar("li", "aula");
    linha.append(
      criarBotao(`▶ ${aula.titulo} · ${aula.origem}`, "aula-titulo", () => tocar(aula, linha)),
      criarBotao("Assistir", "botao estado", () => tocar(aula, linha)),
      criarBotao("Remover", "botao perigo", async () => {
        if (!confirm(`Remover "${aula.titulo}"?`)) return;
        if (aula.arquivo) await anexos.remover(aula.id);
        else estado.videos[chave] = links.filter((v) => v.id !== aula.id);
        salvarEstado();
        desenharAulas();
      })
    );
    return linha;
  });
  $("#lista-aulas").replaceChildren(...linhas);
  if (aulas.length) tocar(aulas[0], linhas[0]);
}

function adicionarLink(evento) {
  evento.preventDefault();
  const url = $("#link-video").value.trim();
  const dados = linkParaPlayer(url);
  if (!dados) {
    $("#aviso-video").textContent = "Cole um link válido do YouTube, Vimeo ou Google Drive.";
    return;
  }
  const lista = (estado.videos[chaveAtual] ||= []);
  lista.push({
    id: Date.now(),
    titulo: $("#nome-video").value.trim() || `Aula ${lista.length + 1}`,
    url
  });
  $("#aviso-video").textContent = salvarEstado() ? "" : "Não foi possível salvar neste navegador.";
  evento.target.reset();
  desenharAulas();
}

/* ---------- 8. BUSCA ---------- */
function buscar() {
  const lista = $("#resultados-busca");
  const termo = normalizar($("#campo-busca").value.trim());
  lista.replaceChildren();
  lista.hidden = !termo;
  if (!termo) return;

  const achados = materias
    .flatMap((materia) => materia.topicos.map((topico) => ({ materia, topico })))
    .filter(({ materia, topico }) =>
      normalizar(`${materia.nome} ${topico.titulo} ${topico.resumo}`).includes(termo))
    // Quem tem o termo no título aparece primeiro
    .sort((a, b) =>
      normalizar(b.topico.titulo).includes(termo) - normalizar(a.topico.titulo).includes(termo));

  achados.forEach(({ materia, topico }) => {
    const botao = criarBotao(topico.titulo, "", () => {
      $("#campo-busca").value = "";
      lista.hidden = true;
      irPara(rota(materia, topico));
    });
    botao.append(criar("small", "", materia.nome));
    const item = criar("li");
    item.append(botao);
    lista.append(item);
  });

  if (!achados.length) lista.append(criar("li", "vazio", "Nenhum conteúdo encontrado."));
}

/* ---------- 9. TEMA CLARO/ESCURO ---------- */
function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  $("#botao-tema").textContent = tema === "escuro" ? "☀️" : "🌙";
}

function alternarTema() {
  estado.tema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  salvarEstado();
  aplicarTema(estado.tema);
}

/* ---------- 10. INICIALIZAÇÃO ---------- */
function iniciar() {
  // Sem escolha salva, usa o tema escuro
  aplicarTema(estado.tema || "escuro");

  $("#botao-tema").addEventListener("click", alternarTema);
  $("#logo").addEventListener("click", (e) => { e.preventDefault(); irPara("#/"); });
  $("#comecar").addEventListener("click", (e) => { e.preventDefault(); $("#materias").scrollIntoView(); });
  $("#botao-voltar").addEventListener("click", () => irPara("#/"));
  $("#botao-voltar-topicos").addEventListener("click", () => irPara(rota(materiaAtual)));
  $("#campo-busca").addEventListener("input", buscar);
  $("#filtro-topicos").addEventListener("input", filtrarTopicos);

  // Status, notas e impressão
  document.querySelectorAll("[data-status]").forEach((b) =>
    b.addEventListener("click", () => definirStatus(b.dataset.status)));
  $("#botao-concluir").addEventListener("click", () =>
    definirStatus(statusDe(chaveAtual) === "concluido" ? "pendente" : "concluido"));
  $("#nota").addEventListener("input", (e) => {
    estado.anotacoes[chaveAtual] = e.target.value;
    $("#aviso-salvo").textContent = salvarEstado()
      ? "✓ Salvo automaticamente"
      : "⚠️ Não foi possível salvar";
  });
  $("#botao-imprimir").addEventListener("click", acaoLateral);
  window.addEventListener("beforeprint", () => { $("#nota-impressa").textContent = $("#nota").value; });

  // Abas: clique e setas do teclado
  const abas = [...document.querySelectorAll("[data-aba]")];
  abas.forEach((aba, i) => {
    aba.addEventListener("click", () => trocarAba(aba.dataset.aba));
    aba.addEventListener("keydown", (e) => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      const proxima = abas[(i + passo + abas.length) % abas.length];
      trocarAba(proxima.dataset.aba);
      proxima.focus();
    });
  });

  // Anexos
  $("#campo-print").addEventListener("change", (e) =>
    anexarArquivos(e.target, "imagem", "#aviso-print", desenharPrints));
  $("#campo-video").addEventListener("change", (e) =>
    anexarArquivos(e.target, "video", "#aviso-video", desenharAulas));
  $("#form-video").addEventListener("submit", adicionarLink);
  $("#fechar-tela-cheia").addEventListener("click", () => $("#tela-cheia").close());

  // Fecha os resultados da busca com Esc ou clique fora
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#resultados-busca").hidden = true;
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".busca")) $("#resultados-busca").hidden = true;
  });

  window.addEventListener("hashchange", desenharRota);
  desenharRota();
}

iniciar();
