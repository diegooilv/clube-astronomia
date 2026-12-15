const dadosFallback = {
  pessoas: [
    {
      nome: "Ana Exemplo",
      cargo: "Professora orientadora (exemplo)",
      contato: "ana.exemplo@example.invalid",
      foto: ""
    },
    {
      nome: "Bruno Exemplo",
      cargo: "Estudante bolsista (exemplo)",
      contato: "bruno.exemplo@example.invalid",
      foto: ""
    }
  ],
  publicacoes: [
    {
      titulo: "Fases da Lua como ferramenta para o ensino de Astronomia",
      tipo: "Artigo fictício",
      ano: "2025",
      resumo: "Exemplo de proposta didática para observar e compreender as fases da Lua.",
      autores: ["Ana Exemplo", "Bruno Exemplo"],
      link: "",
      texto_link: "Acessar publicação"
    },
    {
      titulo: "Mapeando constelações no céu de Rolante",
      tipo: "Trabalho fictício",
      ano: "2024",
      resumo: "Exemplo de registro de observações do céu noturno e de constelações.",
      autores: ["Carla Exemplo", "Ana Exemplo"],
      link: "",
      texto_link: "Acessar trabalho"
    }
  ],
  eventos: [
    {
      titulo: "Noite de observação: Lua e planetas",
      tipo: "Evento fictício",
      ano: "2027",
      descricao: "Evento fictício com atividades introdutórias de observação do céu.",
      local: "Campus Rolante (exemplo)",
      link: "",
      texto_link: "Ver detalhes do evento"
    },
    {
      titulo: "Mostra Jovem do Sistema Solar",
      tipo: "Evento fictício",
      ano: "2027",
      descricao: "Evento fictício com modelos e atividades interativas sobre o Sistema Solar.",
      local: "Feira de Ciências (exemplo)",
      link: "",
      texto_link: "Ver detalhes do evento"
    }
  ],
  encontros: [
    {
      titulo: "Encontro de astronomia: observação do céu",
      tipo: "Encontro fictício",
      ano: "2027",
      descricao: "Exemplo de encontro do Clube para observar o céu e conversar sobre objetos astronômicos.",
      local: "IFRS Campus Rolante (exemplo)",
      link: "",
      texto_link: "Ver detalhes do encontro"
    },
    {
      titulo: "Encontro de estudos: o ciclo de vida das estrelas",
      tipo: "Encontro fictício",
      ano: "2027",
      descricao: "Exemplo de atividade de estudo sobre as etapas da vida das estrelas.",
      local: "IFRS Campus Rolante (exemplo)",
      link: "",
      texto_link: "Ver detalhes do encontro"
    }
  ]
};

function textoDo(registro, campo, valorPadrao = "") {
  const valor = registro[campo];
  return typeof valor === "string" || typeof valor === "number"
    ? String(valor).trim()
    : valorPadrao;
}

function adicionarTexto(elemento, tag, classe, texto) {
  const filho = document.createElement(tag);
  if (classe) filho.className = classe;
  filho.textContent = texto;
  elemento.append(filho);
  return filho;
}

function criarRotulo(tipo, ano) {
  return [tipo, ano].filter(Boolean).join(" · ");
}

function criarFoto(registro, nome) {
  const quadro = document.createElement("div");
  quadro.className = "equipe-foto";

  const iniciais = nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");

  adicionarTexto(quadro, "span", "equipe-iniciais", iniciais || "?");

  const caminhoFoto = textoDo(registro, "foto");
  if (!caminhoFoto) return quadro;

  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(caminhoFoto)) {
    console.error(`O campo foto de "${nome}" deve apontar para um arquivo local.`);
    return quadro;
  }

  const foto = document.createElement("img");
  foto.src = caminhoFoto;
  foto.alt = `Foto de ${nome}`;
  foto.addEventListener(
    "error",
    () => {
      foto.remove();
      console.error(`Não foi possível carregar a foto de "${nome}": ${caminhoFoto}`);
    },
    { once: true }
  );
  quadro.append(foto);
  return quadro;
}

function adicionarLink(card, registro, textoPadrao) {
  const endereco = textoDo(registro, "link");
  if (!endereco) {
    adicionarTexto(
      card,
      "p",
      "pagina-link-placeholder",
      "Link ainda não informado no campo link do JSON."
    );
    return;
  }

  let url;
  try {
    url = new URL(endereco, window.location.href);
  } catch (erro) {
    console.error(`Endereço inválido no campo link: ${endereco}`, erro);
  }

  if (!url || !["http:", "https:", "file:"].includes(url.protocol)) {
    adicionarTexto(
      card,
      "p",
      "pagina-link-placeholder",
      "O link informado não é válido."
    );
    return;
  }

  const texto = textoDo(registro, "texto_link", textoPadrao);
  const link = adicionarTexto(card, "a", "pagina-card-link", texto);
  link.href = url.href;
}

function criarCardPessoa(pessoa) {
  const card = document.createElement("article");
  card.className = "pagina-card equipe-card";
  const nome = textoDo(pessoa, "nome", "Pessoa sem nome");

  card.append(criarFoto(pessoa, nome));
  adicionarTexto(card, "h2", "", nome);
  adicionarTexto(card, "p", "equipe-cargo", textoDo(pessoa, "cargo", "Cargo não informado"));
  adicionarTexto(card, "p", "equipe-contato", textoDo(pessoa, "contato", "Contato não informado"));
  return card;
}

function criarCardPublicacao(publicacao) {
  const card = document.createElement("article");
  card.className = "pagina-card";

  adicionarTexto(
    card,
    "span",
    "pagina-etiqueta",
    criarRotulo(textoDo(publicacao, "tipo", "Publicação"), textoDo(publicacao, "ano"))
  );
  adicionarTexto(card, "h2", "", textoDo(publicacao, "titulo", "Publicação sem título"));
  adicionarTexto(card, "p", "", textoDo(publicacao, "resumo", "Resumo não informado."));

  const autores = Array.isArray(publicacao.autores)
    ? publicacao.autores.filter((autor) => typeof autor === "string").join(", ")
    : textoDo(publicacao, "autores");
  adicionarTexto(card, "p", "", `Autores: ${autores || "não informados"}`);
  adicionarLink(card, publicacao, "Acessar publicação");
  return card;
}

function criarCardAtividade(atividade, tipoPadrao) {
  const card = document.createElement("article");
  card.className = "pagina-card";

  adicionarTexto(
    card,
    "span",
    "pagina-etiqueta",
    criarRotulo(textoDo(atividade, "tipo", tipoPadrao), textoDo(atividade, "ano"))
  );
  adicionarTexto(card, "h2", "", textoDo(atividade, "titulo", "Atividade sem título"));
  adicionarTexto(card, "p", "", textoDo(atividade, "descricao", "Descrição não informada."));
  adicionarTexto(card, "p", "", `Local: ${textoDo(atividade, "local", "não informado")}`);
  adicionarLink(card, atividade, `Ver detalhes de ${tipoPadrao.toLowerCase()}`);
  return card;
}

function criarCardEvento(evento) {
  return criarCardAtividade(evento, "Evento científico");
}

function criarCardEncontro(encontro) {
  return criarCardAtividade(encontro, "Encontro");
}

const criadoresDeCard = {
  pessoas: criarCardPessoa,
  publicacoes: criarCardPublicacao,
  eventos: criarCardEvento,
  encontros: criarCardEncontro
};

function obterRegistros(dados, categoria) {
  const conteudo = dados && dados[categoria];
  const registros = Array.isArray(conteudo)
    ? conteudo
    : conteudo && typeof conteudo === "object"
      ? [conteudo]
      : null;

  if (
    !registros ||
    registros.length === 0 ||
    registros.some((registro) => !registro || typeof registro !== "object" || Array.isArray(registro))
  ) {
    console.error(`A lista "${categoria}" está ausente ou inválida. Usando os dados de fallback.`);
    return dadosFallback[categoria];
  }
  return registros;
}

function carregarLista(lista) {
  const categoria = lista.dataset.conteudo;
  const arquivo = lista.dataset.arquivo;
  const criarCard = criadoresDeCard[categoria];
  const fallback = dadosFallback[categoria];

  if (!criarCard || !fallback) {
    console.error(`Categoria de conteúdo desconhecida: ${categoria}`);
    return;
  }

  function mostrarFallback() {
    lista.replaceChildren(...fallback.map(criarCard));
  }

  if (!arquivo) {
    console.error(`O arquivo JSON não foi informado para a categoria "${categoria}".`);
    mostrarFallback();
    return;
  }

  fetch(arquivo, { cache: "no-store" })
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error(`Falha ao carregar ${arquivo}: HTTP ${resposta.status}`);
      }
      return resposta.json();
    })
    .then((dados) => {
      lista.replaceChildren(...obterRegistros(dados, categoria).map(criarCard));
    })
    .catch((erro) => {
      console.error(`Não foi possível carregar ${arquivo}. Exibindo dois exemplos de ${categoria}.`, erro);
      mostrarFallback();
    });
}

document.querySelectorAll("[data-conteudo]").forEach(carregarLista);
