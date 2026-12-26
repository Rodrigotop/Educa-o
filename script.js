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
    topicos: [
      { id: "regencia", titulo: "Regência Nominal e Verbal", resumo: "Estuda a relação entre um termo e seu complemento e qual preposição ele exige. Ex.: \"assistir ao filme\" (ver) e \"ter amor a alguém\"." },
      { id: "crase", titulo: "Crase", resumo: "É a fusão da preposição \"a\" com o artigo \"a(s)\" ou com o \"a\" inicial de pronomes como \"aquele\". Ex.: \"Fui à escola\"." },
      { id: "concordancia", titulo: "Concordância Verbal e Nominal", resumo: "O verbo concorda com o sujeito; artigos, adjetivos e numerais concordam com o substantivo." }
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
    if (materia === materiaAtual) card.classList.add("ativo");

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

/* ---------- 5. ÁREA DE ESTUDO ---------- */
function abrirMateria(materia, idTopico) {
  materiaAtual = materia;
  $("#titulo-materia").textContent = `${materia.icone} ${materia.nome}`;
  $("#lista-topicos").replaceChildren(
    ...materia.topicos.map((topico) => criarTopico(materia, topico, topico.id === idTopico))
  );
  $("#area-estudo").hidden = false;
  atualizarProgressoMateria();
  desenharGrade();

  const alvo = idTopico ? document.getElementById(`topico-${idTopico}`) : $("#area-estudo");
  alvo.scrollIntoView();
  (idTopico ? alvo.querySelector("summary") : $("#titulo-materia")).focus({ preventScroll: true });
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

function atualizarProgressoMateria() {
  $("#progresso-materia").textContent =
    `${contarConcluidos(materiaAtual)} de ${materiaAtual.topicos.length} tópicos concluídos`;
}

function fecharMateria() {
  materiaAtual = null;
  $("#area-estudo").hidden = true;
  desenharGrade();
  $("#materias").scrollIntoView();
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
  $("#botao-voltar").addEventListener("click", fecharMateria);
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
