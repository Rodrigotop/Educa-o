/* =========================================================
   EducaMais - frontend
   Os dados vêm da API. Esconder botões aqui é só conveniência:
   quem decide o que cada usuário pode fazer é o SERVIDOR.
   Todo texto entra na página com textContent (nunca innerHTML).
   ========================================================= */
"use strict";

let usuario = null;          // { nome, email, role }
let materias = [];
let materiaAtual = null;
let topicoAtual = null;
let dadosEstudo = null;      // conteúdo, status, nota e prints do tópico aberto
let visita = 0;              // ignora respostas de uma tela que já foi fechada
const NOMES_STATUS = { pendente: "Pendente", revisar: "Revisar", concluido: "Concluído" };

/* ---------- API ---------- */
async function api(caminho, { metodo = "GET", corpo, arquivo } = {}) {
  const resposta = await fetch(`/api${caminho}`, {
    method: metodo,
    credentials: "same-origin",
    headers: arquivo ? { "Content-Type": "application/octet-stream" }
      : corpo ? { "Content-Type": "application/json" } : {},
    body: arquivo || (corpo && JSON.stringify(corpo)),
    keepalive: !arquivo && metodo !== "GET"
  });
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    if (resposta.status === 401 && caminho !== "/login") mostrarLogin();
    throw new Error(dados.erro || "Não foi possível completar a ação.");
  }
  return dados;
}

/* Executa uma ação e mostra o erro no elemento indicado */
async function tentar(aviso, acao) {
  try {
    $(aviso).textContent = "";
    await acao();
  } catch (erro) {
    $(aviso).textContent = erro.message;
  }
}

/* ---------- Apoio ---------- */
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

const rota = (materia, topico) => `#/${materia.slug}${topico ? `/${topico.slug}` : ""}`;
const concluidos = (topicos) => topicos.filter((t) => t.status === "concluido").length;
const porcentagem = (parte, total) => (total ? Math.round((parte / total) * 100) : 0);
const normalizar = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const paraSlug = (texto) => normalizar(texto).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
const ehMaster = () => usuario?.role === "master";

async function carregarCatalogo() {
  const c = await api("/catalogo");
  const status = new Map(c.progresso.map((p) => [p.topico_id, p.status]));
  const topicos = c.topicos.map((t) => ({ ...t, resumo: t.resumo || "", status: status.get(t.id) || "pendente" }));
  materias = c.materias.map((m) => ({
    ...m,
    topicos: topicos.filter((t) => t.materia_id === m.id),
    categorias: c.categorias.filter((x) => x.materia_id === m.id)
      .map((x) => ({ ...x, topicos: topicos.filter((t) => t.categoria_id === x.id) }))
  }));
}

/* ---------- Navegação ---------- */
function mostrarTela(nome) {
  ["login", "inicio", "materia", "topico", "painel", "perfil"].forEach((tela) =>
    $(`#tela-${tela}`).classList.toggle("oculta", tela !== nome));
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Alterna entre as abas "Entrar" e "Novo aluno?" */
function mostrarFormulario(nome) {
  ["login", "cadastro"].forEach((n) => ($(`#form-${n}`).hidden = n !== nome));
  $("#aba-entrar").setAttribute("aria-selected", nome === "login");
  $("#aba-cadastro").setAttribute("aria-selected", nome === "cadastro");
}

function mostrarLogin() {
  usuario = null;
  materias = [];
  limparTopico();
  // Tira da página o que era do usuário anterior
  ["#acoes-grade", "#acoes-materia", "#acoes-topico", "#modal-campos", "#grade-materias", "#lista-topicos", "#painel-resumo", "#painel-macetes", "#lista-usuarios",
    "#lista-auditoria", "#resultados-busca"].forEach((s) => $(s).replaceChildren());
  $("#nota").value = $("#campo-busca").value = "";
  $("#form-cadastro").reset();
  $("#erro-cadastro").textContent = "";
  mostrarFormulario("login");
  document.querySelectorAll(".so-logado, #botao-painel").forEach((e) => (e.hidden = true));
  fecharMenu();
  $("#modal").close();
  ["#perfil-avatar", "#perfil-nome", "#perfil-role", "#dados-avatar", "#dados-nome", "#dados-email",
    "#dados-role", "#perfil-numeros", "#perfil-materias", "#perfil-revisar", "#perfil-proximos"]
    .forEach((s) => $(s).replaceChildren());
  mostrarTela("login");
}

async function entrar() {
  usuario = await api("/eu");
  await carregarCatalogo();
  document.querySelectorAll(".so-logado").forEach((e) => (e.hidden = false));
  $("#botao-painel").hidden = !ehMaster();
  mostrarPerfil();
  desenharRota();
}

/* ---------- Perfil ---------- */
function mostrarPerfil() {
  const papel = ehMaster() ? "Master" : "Aluno";
  $("#perfil-avatar").textContent = $("#dados-avatar").textContent = (usuario.nome.trim()[0] || "?").toUpperCase();
  $("#perfil-nome").textContent = $("#dados-nome").textContent = usuario.nome;
  $("#perfil-role").textContent = $("#dados-role").textContent = papel;
  $("#dados-email").textContent = usuario.email;
}

function fecharMenu() {
  $("#menu-perfil").hidden = true;
  $("#botao-perfil").setAttribute("aria-expanded", "false");
}

/* Página "Meu Perfil": resumo do estudo de quem está logado */
function abrirPerfil() {
  const todos = materias.flatMap((materia) => materia.topicos.map((topico) => ({ materia, topico })));
  const com = (status) => todos.filter((x) => x.topico.status === status);
  const feitos = com("concluido").length;

  $("#perfil-numeros").replaceChildren(...[
    [feitos, "concluídos"], [com("revisar").length, "para revisar"],
    [com("pendente").length, "pendentes"], [`${porcentagem(feitos, todos.length)}%`, "do conteúdo"]
  ].map(([valor, rotulo]) => {
    const caixa = criar("div", "caixa numero");
    caixa.append(criar("strong", "", valor), criar("span", "texto-suave", rotulo));
    return caixa;
  }));

  $("#perfil-materias").replaceChildren(...materias.filter((m) => m.topicos.length).map((materia) => {
    const total = materia.topicos.length;
    const ok = concluidos(materia.topicos);
    const linha = criarBotao("", "perfil-materia", () => irPara(rota(materia)));
    const barra = criar("span", "barra");
    const preenchimento = criar("span");
    preenchimento.style.width = `${porcentagem(ok, total)}%`;
    barra.append(preenchimento);
    linha.append(criar("span", "", `${materia.icone} ${materia.nome}`), criar("small", "", `${ok}/${total}`), barra);
    return linha;
  }));

  const listar = (seletor, itens, vazio) => {
    $(seletor).replaceChildren(...itens.slice(0, 5).map(({ materia, topico }) => {
      const botao = criarBotao(topico.titulo, "", () => irPara(rota(materia, topico)));
      botao.append(criar("small", "", materia.nome));
      const item = criar("li");
      item.append(botao);
      return item;
    }));
    if (!itens.length) $(seletor).append(criar("li", "texto-suave", vazio));
  };
  listar("#perfil-revisar", com("revisar"), "Nada marcado para revisar.");
  listar("#perfil-proximos", com("pendente"), "Nenhum assunto pendente.");
  mostrarTela("perfil");
  $("#dados-nome").focus({ preventScroll: true });
}

/* ---------- Modo edição (master) ---------- */
let salvarModal = null;

/* campos: [{ nome, rotulo, valor, tipo: "texto" | "area" | "lista", opcoes, max }] */
function abrirModal(titulo, campos, salvar) {
  $("#modal-titulo").textContent = titulo;
  $("#modal-erro").textContent = "";
  $("#modal-campos").replaceChildren(...campos.map((c) => {
    const rotulo = criar("label", "", c.rotulo);
    const campo = criar(c.tipo === "area" ? "textarea" : c.tipo === "lista" ? "select" : "input", "campo");
    campo.name = c.nome;
    if (c.tipo === "lista") campo.append(...c.opcoes.map(([texto, valor]) => new Option(texto, valor)));
    else if (c.tipo === "area") campo.rows = c.linhas || 4;
    if (c.max) campo.maxLength = c.max;
    campo.required = !c.opcional;
    campo.value = c.valor ?? "";
    rotulo.append(campo);
    return rotulo;
  }));
  salvarModal = salvar;
  $("#modal").showModal();
}

/* Recarrega o catálogo e redesenha (grade, matéria, breadcrumb) */
async function atualizar(endereco) {
  await carregarCatalogo();
  if (endereco) history.replaceState(null, "", endereco);
  desenharRota();
}

function excluir(pergunta, caminho, endereco) {
  if (!confirm(pergunta)) return;
  api(caminho, { metodo: "DELETE" }).then(() => atualizar(endereco)).catch((e) => alert(e.message));
}

function editarMateria(materia) {
  abrirModal(materia ? "Renomear matéria" : "Nova matéria", [
    { nome: "nome", rotulo: "Nome", valor: materia?.nome, max: 100 },
    { nome: "slug", rotulo: "Endereço (slug)", valor: materia?.slug, max: 80, opcional: true },
    { nome: "icone", rotulo: "Ícone (emoji)", valor: materia?.icone || "📘", max: 16 }
  ], async (d) => {
    const corpo = { nome: d.nome, icone: d.icone, slug: paraSlug(d.slug || d.nome) };
    await api(materia ? `/materias/${materia.id}` : "/materias", { metodo: materia ? "PUT" : "POST", corpo });
    await atualizar(materia && materiaAtual ? `#/${corpo.slug}` : "");
  });
}

function editarCategoria(materia, categoria) {
  abrirModal(categoria ? "Renomear categoria" : "Nova categoria",
    [{ nome: "nome", rotulo: "Nome", valor: categoria?.nome, max: 120 }], async (d) => {
      await api(categoria ? `/categorias/${categoria.id}` : "/categorias",
        { metodo: categoria ? "PUT" : "POST", corpo: categoria ? d : { ...d, materia_id: materia.id } });
      await atualizar();
    });
}

const MODELO_CONTEUDO = {
  blocos: [{ titulo: "1. Título", texto: "Explicação", prova: "Como aparece na prova" }],
  atencao: "Cuidado com...",
  macetes: { tabela: [["Coluna 1", "Coluna 2"]], erros: [["Erro", "Por quê"]], eliminacao: ["Passo 1"] }
};

async function editarTopico(materia, topico, categoriaId) {
  let conteudo = null;
  if (topico) {
    try { conteudo = (await api(`/topicos/${topico.id}/estudo`)).conteudo; } catch (e) { return alert(e.message); }
  }
  abrirModal(topico ? "Editar tópico" : "Novo tópico", [
    { nome: "titulo", rotulo: "Título", valor: topico?.titulo, max: 160 },
    { nome: "categoria", rotulo: "Categoria", tipo: "lista", opcional: true,
      valor: topico ? topico.categoria_id || "" : categoriaId || "",
      opcoes: [["Sem categoria", ""], ...materia.categorias.map((c) => [c.nome, c.id])] },
    { nome: "resumo", rotulo: "Resumo base", tipo: "area", valor: topico?.resumo, max: 5000 },
    ...(topico ? [{ nome: "conteudo", rotulo: "Resumo Completo e Macetes (JSON; vazio remove)", tipo: "area", linhas: 12,
      opcional: true, valor: JSON.stringify(conteudo || MODELO_CONTEUDO, null, 2) }] : [])
  ], async (d) => {
    const corpo = { titulo: d.titulo, resumo: d.resumo, categoria_id: d.categoria ? Number(d.categoria) : null };
    if (topico) {
      // O modelo de exemplo, sem alterações, não é gravado
      const inalterado = !conteudo && d.conteudo === JSON.stringify(MODELO_CONTEUDO, null, 2);
      if (!inalterado) {
        try { corpo.conteudo = d.conteudo.trim() ? JSON.parse(d.conteudo) : null; }
        catch { throw new Error("O JSON tem um erro de digitação (vírgula, aspas ou chaves)."); }
      }
      await api(`/topicos/${topico.id}`, { metodo: "PUT", corpo });
    } else {
      await api("/topicos", { metodo: "POST", corpo: { ...corpo, materia_id: materia.id, slug: paraSlug(d.titulo) } });
    }
    await atualizar();
  });
}

/* Botões discretos; só são criados para o master */
function acoesAdmin(itens) {
  if (!ehMaster()) return [];
  return itens.map(([texto, acao, perigo]) => criarBotao(texto, `botao mini${perigo ? " perigo" : ""}`, acao));
}

function irPara(endereco) {
  if (location.hash === endereco) desenharRota();
  else location.hash = endereco;
}

function desenharRota() {
  if (!usuario) return;
  salvarNotaPendente();
  limparTopico();
  const [, idMateria, idTopico] = location.hash.split("/");
  const materia = materias.find((m) => m.slug === idMateria);
  const topico = materia?.topicos.find((t) => t.slug === idTopico);
  materiaAtual = materia || null;

  if (idMateria === "perfil") abrirPerfil();
  else if (idMateria === "painel" && ehMaster()) abrirPainel();
  else if (topico) abrirTopico(materia, topico);
  else if (materia) abrirMateria(materia);
  else {
    desenharGrade();
    mostrarTela("inicio");
  }
}

/* ---------- Tela inicial ---------- */
/* Descrição e cor de cada matéria principal */
const DETALHES = {
  portugues: ["Interpretação, gramática e semântica.", "#5aa9ff"],
  matematica: ["Porcentagem, equações e proporções.", "#f0b429"],
  historia: ["Brasil e mundo, da colônia à Era Vargas.", "#f08a5d"],
  ciencias: ["Célula, fotossíntese e genética.", "#3ecf7a"],
  geografia: ["Cartografia, climas e biomas.", "#2ec4b6"],
  constitucional: ["Princípios, direitos e remédios.", "#a98bfa"]
};

function desenharGrade() {
  // Matéria sem nenhum tópico não aparece na grade (continua disponível no Painel)
  const comTopicos = materias.filter((m) => ehMaster() || m.topicos.length);
  $("#acoes-grade").replaceChildren(...acoesAdmin([["+ Adicionar matéria", () => editarMateria()]]));
  $("#grade-materias").replaceChildren(...comTopicos.map((materia) => {
    const total = materia.topicos.length;
    const pct = porcentagem(concluidos(materia.topicos), total);
    const [descricao, cor] = DETALHES[materia.slug] || ["Resumos e videoaulas por tópico.", ""];
    const card = criarBotao("", "card", () => irPara(rota(materia)));
    if (cor) card.style.setProperty("--cor", cor);
    card.append(
      criar("span", "card-icone", materia.icone),
      criar("span", "card-nome", materia.nome),
      criar("span", "card-descricao", descricao),
      criar("span", "card-info", `${total} ${total === 1 ? "tópico" : "tópicos"} · ${pct}% concluído`)
    );
    const barra = criar("span", "barra");
    const preenchimento = criar("span");
    preenchimento.style.width = `${pct}%`;
    barra.append(preenchimento);
    card.append(barra);
    return card;
  }));
  const todos = materias.flatMap((m) => m.topicos);
  const feitos = concluidos(todos);
  $("#progresso-geral").textContent = `${feitos} de ${todos.length} tópicos concluídos`;
  $("#barra-geral span").style.width = `${porcentagem(feitos, todos.length)}%`;
}

/* ---------- Tela da matéria ---------- */
function abrirMateria(materia) {
  $("#titulo-materia").textContent = `${materia.icone} ${materia.nome}`;
  $("#filtro-topicos").value = "";
  $("#filtro-vazio").hidden = true;

  $("#acoes-materia").replaceChildren(...acoesAdmin([
    ["Renomear", () => editarMateria(materia)],
    ["+ Categoria", () => editarCategoria(materia)],
    ["+ Tópico", () => editarTopico(materia)],
    ["Excluir", () => excluir(
      `Excluir "${materia.nome}"? Isso apaga ${materia.topicos.length} tópicos, com videoaulas, notas e prints dos alunos. Não dá para desfazer.`,
      `/materias/${materia.id}`, "#/"), true]
  ]));

  const montar = (topico) => {
    const linha = criarBotao("", "topico", () => irPara(rota(materia, topico)));
    linha.append(criar("span", "", topico.titulo));
    linha.append(criar("span", `selo ${topico.status}`, NOMES_STATUS[topico.status]));
    const caixa = criar("div", "topico-linha");
    caixa.id = `topico-${topico.slug}`;
    caixa.append(linha, ...acoesAdmin([
      ["Editar", () => editarTopico(materia, topico)],
      ["Excluir", () => excluir(`Excluir o tópico "${topico.titulo}", com videoaulas, notas e prints?`,
        `/topicos/${topico.id}`), true]
    ]));
    return caixa;
  };

  const blocos = materia.categorias.map((categoria, indice) => {
    const secao = criar("details", "categoria");
    secao.open = indice === 0;
    const titulo = criar("summary", "", categoria.nome);
    titulo.append(criar("small", "", `${concluidos(categoria.topicos)}/${categoria.topicos.length}`));
    const lista = criar("div", "lista-topicos");
    const acoes = criar("div", "acoes admin");
    acoes.append(...acoesAdmin([
      ["Renomear", () => editarCategoria(materia, categoria)],
      ["+ Tópico", () => editarTopico(materia, null, categoria.id)],
      ["Excluir", () => excluir(`Excluir a categoria "${categoria.nome}"? Os tópicos ficam sem categoria.`,
        `/categorias/${categoria.id}`), true]
    ]));
    lista.append(acoes, ...categoria.topicos.map(montar));
    secao.append(titulo, lista);
    return secao;
  });
  $("#lista-topicos").replaceChildren(
    ...blocos, ...materia.topicos.filter((t) => !t.categoria_id).map(montar));

  const feitos = concluidos(materia.topicos);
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
    document.getElementById(`topico-${topico.slug}`).hidden = !combina;
    if (combina) visiveis++;
  });

  document.querySelectorAll(".categoria").forEach((secao) => {
    // Guarda como a seção estava antes do filtro, para restaurar depois
    if (termo && !secao.dataset.antes) secao.dataset.antes = secao.open ? "aberta" : "fechada";
    const temResultado = Boolean(secao.querySelector(".topico-linha:not([hidden])"));
    secao.hidden = Boolean(termo) && !temResultado;
    if (termo) {
      secao.open = temResultado;
    } else if (secao.dataset.antes) {
      secao.open = secao.dataset.antes === "aberta";
      delete secao.dataset.antes;
    }
  });

  $("#filtro-vazio").hidden = visiveis > 0;
}

/* ---------- Tela do tópico ---------- */
async function abrirTopico(materia, topico) {
  topicoAtual = topico;
  const minhaVisita = visita;
  const categoria = materia.categorias.find((c) => c.id === topico.categoria_id);

  const link = criar("a", "", materia.nome);
  link.href = rota(materia);
  $("#breadcrumb").replaceChildren(...[link, categoria?.nome, topico.titulo].filter(Boolean).map((item) => {
    const li = criar("li");
    li.append(item);
    return li;
  }));
  $("#titulo-topico").textContent = topico.titulo;

  $("#aba-video").textContent = ehMaster() ? "📺 Videoaula (Anexar)" : "📺 Videoaula";
  $("#form-video").hidden = !ehMaster();
  $("#acoes-topico").replaceChildren(...acoesAdmin([
    ["Editar tópico", () => editarTopico(materia, topico)],
    ["Excluir", () => excluir(`Excluir o tópico "${topico.titulo}", com videoaulas, notas e prints?`,
      `/topicos/${topico.id}`, rota(materia)), true]
  ]));
  $("#nota").value = "";
  $("#nota").disabled = true;
  $("#aviso-salvo").textContent = "";
  $("#painel-resumo").replaceChildren();
  $("#painel-macetes").replaceChildren();
  trocarAba("resumo");
  mostrarTela("topico");
  $("#titulo-topico").focus({ preventScroll: true });
  desenharAulas();

  await tentar("#aviso-salvo", async () => {
    const dados = await api(`/topicos/${topico.id}/estudo`);
    if (minhaVisita !== visita) return;
    dadosEstudo = dados;
    topico.status = dados.status;
    $("#nota").value = dados.nota;
    $("#nota").disabled = false;
    $("#aviso-salvo").textContent = "✓ Salvo automaticamente";
    atualizarStatus();
    desenharResumo(topico);
    desenharMacetes();
    desenharPrints();
  });
}

function limparTopico() {
  visita++;
  $("#player").replaceChildren();
  $("#galeria").replaceChildren();
  $("#lista-aulas").replaceChildren();
  $("#aviso-video").textContent = $("#aviso-print").textContent = "";
  topicoAtual = dadosEstudo = null;
}

async function definirStatus(status) {
  const topico = topicoAtual;
  await tentar("#aviso-salvo", async () => {
    await api(`/topicos/${topico.id}/status`, { metodo: "PUT", corpo: { status } });
    topico.status = status;
    if (topico === topicoAtual) atualizarStatus();
  });
}

function atualizarStatus() {
  const atual = topicoAtual.status;
  document.querySelectorAll("[data-status]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.status === atual)));
  const botao = $("#botao-concluir");
  botao.setAttribute("aria-pressed", String(atual === "concluido"));
  botao.textContent = atual === "concluido" ? "✓ Concluído" : "Marcar como Concluído";
}

/* Bloco de notas: salva 0,6 s depois da última tecla (ou ao sair da tela) */
let notaPendente = null;
function agendarNota() {
  clearTimeout(notaPendente?.relogio);
  $("#aviso-salvo").textContent = "Salvando...";
  notaPendente = { id: topicoAtual.id, nota: $("#nota").value, relogio: setTimeout(salvarNotaPendente, 600) };
}
function salvarNotaPendente() {
  if (!notaPendente) return Promise.resolve();
  const { id, nota, relogio } = notaPendente;
  clearTimeout(relogio);
  notaPendente = null;
  return tentar("#aviso-salvo", async () => {
    await api(`/topicos/${id}/nota`, { metodo: "PUT", corpo: { nota } });
    $("#aviso-salvo").textContent = "✓ Salvo automaticamente";
  });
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

/* Aba 1: Resumo Completo (textos vindos do banco) */
function desenharResumo(topico) {
  const conteudo = dadosEstudo.conteudo;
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
  const macetes = dadosEstudo.conteudo?.macetes;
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
const TIPOS_IMAGEM = ["image/png", "image/jpeg", "image/webp", "image/gif"];

async function desenharPrints() {
  $("#galeria").replaceChildren(...dadosEstudo.prints.map((item) => {
    const url = `/api/prints/${item.id}`;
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
      criarBotao("Remover", "botao perigo", () => {
        if (!confirm(`Remover "${item.nome}"?`)) return;
        tentar("#aviso-print", async () => {
          await api(`/prints/${item.id}`, { metodo: "DELETE" });
          await recarregarPrints();
        });
      })
    );
    figura.append(ampliar, criar("figcaption", "", item.nome), acoes);
    return figura;
  }), criarBotao("+ Enviar nova imagem ou print de anotação (PNG, JPG)", "novo-print",
    () => $("#campo-print").click()));
}

async function recarregarPrints() {
  const minhaVisita = visita;
  const dados = await api(`/topicos/${topicoAtual.id}/estudo`);
  if (minhaVisita !== visita) return;
  dadosEstudo.prints = dados.prints;
  desenharPrints();
}

function abrirTelaCheia(url, nome) {
  $("#imagem-cheia").src = url;
  $("#imagem-cheia").alt = nome;
  $("#tela-cheia").showModal();
}

async function anexarPrints(campo) {
  const topico = topicoAtual;
  const minhaVisita = visita;
  const arquivos = [...campo.files];
  campo.value = "";
  await tentar("#aviso-print", async () => {
    for (const arquivo of arquivos) {
      if (!TIPOS_IMAGEM.includes(arquivo.type) || arquivo.size > 5 * 1024 * 1024) {
        throw new Error(`Não foi possível anexar ${arquivo.name}: use imagem de até 5 MB.`);
      }
      const nome = encodeURIComponent(arquivo.name.slice(0, 160));
      await api(`/topicos/${topico.id}/prints?nome=${nome}`, { metodo: "POST", arquivo });
    }
  });
  // Mantém a mensagem de erro, se houver, e atualiza a galeria
  if (minhaVisita === visita) await recarregarPrints().catch(() => {});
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
  const dados = linkParaPlayer(aula.url_video);
  if (!dados) return;
  const player = criar("iframe");
  player.src = dados.src;
  player.title = aula.titulo;
  player.allow = "fullscreen; encrypted-media; picture-in-picture";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  $("#player").replaceChildren(player, criar("p", "texto-suave", `Assistindo: ${aula.titulo}`));
  document.querySelectorAll(".aula").forEach((a) => {
    a.classList.toggle("ativa", a === linha);
    a.querySelector(".estado").textContent = a === linha ? "Assistindo" : "Assistir";
  });
}

async function desenharAulas() {
  const topico = topicoAtual;
  const minhaVisita = visita;
  await tentar("#aviso-video", async () => {
    const aulas = await api(`/topicos/${topico.id}/videoaulas`);
    if (minhaVisita !== visita) return;
    $("#player").replaceChildren(criar("p", "vazio-aba",
      aulas.length ? "" : "Nenhuma aula anexada a este tópico ainda."));
    const linhas = aulas.map((aula, indice) => {
      const linha = criar("li", "aula");
      linha.append(
        criarBotao(`▶ ${aula.titulo} · ${linkParaPlayer(aula.url_video)?.origem}`, "aula-titulo", () => tocar(aula, linha)),
        criarBotao("Assistir", "botao estado", () => tocar(aula, linha))
      );
      const mover = (direcao) => () => tentar("#aviso-video", async () => {
        await api(`/videoaulas/${aula.id}/mover`, { metodo: "POST", corpo: { direcao } });
        await desenharAulas();
      });
      linha.append(...acoesAdmin([
        ...(indice > 0 ? [["↑", mover("cima")]] : []),
        ...(indice < aulas.length - 1 ? [["↓", mover("baixo")]] : []),
        ["Editar", () => abrirModal("Editar videoaula", [
          { nome: "titulo", rotulo: "Título", valor: aula.titulo, max: 160 },
          { nome: "url_video", rotulo: "Link (YouTube, Vimeo ou Drive)", valor: aula.url_video, max: 500 }
        ], async (d) => {
          await api(`/videoaulas/${aula.id}`, { metodo: "PUT", corpo: d });
          await desenharAulas();
        })],
        ["Remover", () => {
          if (!confirm(`Remover "${aula.titulo}"?`)) return;
          tentar("#aviso-video", async () => {
            await api(`/videoaulas/${aula.id}`, { metodo: "DELETE" });
            await desenharAulas();
          });
        }, true]
      ]));
      return linha;
    });
    $("#lista-aulas").replaceChildren(...linhas);
    if (aulas.length) tocar(aulas[0], linhas[0]);
  });
}

/* ---------- Painel do master ---------- */
async function abrirPainel() {
  mostrarTela("painel");
  await tentar("#aviso-painel", desenharPainel);
}

async function desenharPainel() {
  const [usuarios, logs] = await Promise.all(["usuarios", "auditoria"].map((r) => api(`/admin/${r}`)));

  const cabecalho = criar("tr");
  cabecalho.append(...["Nome", "E-mail", "Nível", "Situação"].map((t) => criar("th", "", t)));
  $("#lista-usuarios").replaceChildren(cabecalho, ...usuarios.map((u) => {
    const nivel = criar("select");
    nivel.append(new Option("aluno", "aluno"), new Option("master", "master"));
    nivel.value = u.role;
    nivel.addEventListener("change", () => alterarUsuario(u, { role: nivel.value }));
    const situacao = criarBotao(u.ativo ? "Desativar" : "Ativar", "botao",
      () => alterarUsuario(u, { ativo: !u.ativo }));

    const tr = criar("tr");
    [u.nome, u.email, nivel, situacao].forEach((valor) => {
      const td = criar("td");
      td.append(valor);
      tr.append(td);
    });
    return tr;
  }));

  $("#lista-auditoria").replaceChildren(...logs.map((l) => criar("li", "",
    `${new Date(l.criado_em).toLocaleString("pt-BR")} · ${l.nome} · ${l.acao}: ${l.detalhe}`)));
  preencherSelects();
}

function alterarUsuario(u, mudanca) {
  const confirmado = confirm(`Alterar o acesso de ${u.email}?`);
  tentar("#aviso-painel", async () => {
    try {
      if (confirmado) await api(`/admin/usuarios/${u.id}`, { metodo: "PATCH", corpo: mudanca });
    } finally {
      await desenharPainel();
    }
  });
}

function preencherSelects() {
  ["#form-categoria", "#form-topico"].forEach((form) => {
    const select = $(`${form} [name=materia_id]`);
    const antes = select.value;
    select.replaceChildren(...materias.map((m) => new Option(m.nome, m.id)));
    if (antes) select.value = antes;
  });
  preencherCategorias();
}

function preencherCategorias() {
  const materia = materias.find((m) => m.id === Number($("#form-topico [name=materia_id]").value));
  $("#form-topico [name=categoria_id]").replaceChildren(
    new Option("Sem categoria", ""), ...(materia?.categorias || []).map((c) => new Option(c.nome, c.id)));
}

/* Liga um formulário do painel a uma rota de criação */
function formularioDoPainel(seletor, caminho, preparar) {
  $(seletor).addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    tentar("#aviso-painel", async () => {
      await api(caminho, { metodo: "POST", corpo: preparar(Object.fromEntries(new FormData(form))) });
      form.reset();
      await carregarCatalogo();
      await desenharPainel();
    });
  });
}

/* ---------- Busca ---------- */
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

/* ---------- Tema (única preferência guardada no navegador) ---------- */
function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  $("#botao-tema").textContent = tema === "escuro" ? "☀️" : "🌙";
}

function alternarTema() {
  const tema = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
  try { localStorage.setItem("educamais:tema", tema); } catch { /* sem armazenamento */ }
  aplicarTema(tema);
}

/* ---------- Inicialização ---------- */
function iniciar() {
  // Sem escolha salva, usa o tema escuro
  let tema;
  try { tema = localStorage.getItem("educamais:tema"); } catch { /* sem armazenamento */ }
  aplicarTema(tema || "escuro");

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
    definirStatus(topicoAtual.status === "concluido" ? "pendente" : "concluido"));
  $("#nota").addEventListener("input", agendarNota);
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

  // Anexos, videoaulas e edição
  $("#campo-print").addEventListener("change", (e) => anexarPrints(e.target));
  $("#form-video").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    tentar("#aviso-video", async () => {
      await api(`/topicos/${topicoAtual.id}/videoaulas`, {
        metodo: "POST", corpo: { titulo: $("#nome-video").value, url_video: $("#link-video").value }
      });
      form.reset();
      desenharAulas();
    });
  });
  // Modal de edição
  $("#modal-cancelar").addEventListener("click", () => $("#modal").close());
  $("#modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    tentar("#modal-erro", async () => {
      await salvarModal(Object.fromEntries(new FormData(e.target)));
      $("#modal").close();
    });
  });

  // Login, cadastro, logout e painel
  $("#aba-entrar").addEventListener("click", () => mostrarFormulario("login"));
  $("#aba-cadastro").addEventListener("click", () => mostrarFormulario("cadastro"));
  $("#form-cadastro").addEventListener("submit", (e) => {
    e.preventDefault();
    tentar("#erro-cadastro", async () => {
      const senha = $("#cadastro-senha").value;
      if (senha !== $("#cadastro-confirma").value) throw new Error("As senhas não são iguais.");
      await api("/cadastro", { metodo: "POST", corpo: { nome: $("#cadastro-nome").value, email: $("#cadastro-email").value, senha } });
      e.target.reset();
      history.replaceState(null, "", "#/");
      await entrar();
    });
  });
  $("#form-login").addEventListener("submit", (e) => {
    e.preventDefault();
    tentar("#erro-login", async () => {
      await api("/login", { metodo: "POST", corpo: { email: $("#login-email").value, senha: $("#login-senha").value } });
      e.target.reset();
      await entrar();
    });
  });
  $("#botao-sair").addEventListener("click", async () => {
    await salvarNotaPendente();
    await api("/logout", { metodo: "POST" }).catch(() => {});
    history.replaceState(null, "", "#/");
    mostrarLogin();
  });
  window.addEventListener("pagehide", salvarNotaPendente);
  $("#botao-painel").addEventListener("click", () => { fecharMenu(); irPara("#/painel"); });
  $("#botao-perfil").addEventListener("click", () => {
    const abrir = $("#menu-perfil").hidden;
    $("#menu-perfil").hidden = !abrir;
    $("#botao-perfil").setAttribute("aria-expanded", String(abrir));
  });
  $("#botao-meu-perfil").addEventListener("click", () => { fecharMenu(); irPara("#/perfil"); });
  $("#botao-voltar-perfil").addEventListener("click", () => irPara("#/"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".perfil")) fecharMenu(); });
  $("#form-topico [name=materia_id]").addEventListener("change", preencherCategorias);
  formularioDoPainel("#form-usuario", "/admin/usuarios", (d) => d);
  formularioDoPainel("#form-materia", "/materias", (d) => ({ ...d, slug: paraSlug(d.nome) }));
  formularioDoPainel("#form-categoria", "/categorias", (d) => ({ ...d, materia_id: Number(d.materia_id) }));
  formularioDoPainel("#form-topico", "/topicos", (d) => ({
    ...d, materia_id: Number(d.materia_id), categoria_id: d.categoria_id ? Number(d.categoria_id) : null,
    slug: paraSlug(d.titulo)
  }));

  $("#fechar-tela-cheia").addEventListener("click", () => $("#tela-cheia").close());

  // Fecha os resultados da busca com Esc ou clique fora
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#resultados-busca").hidden = true;
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".busca")) $("#resultados-busca").hidden = true;
  });

  window.addEventListener("hashchange", desenharRota);
  mostrarLogin();
  entrar().catch(() => mostrarLogin()); // já existe sessão?
}

iniciar();
