//B1 - Definição dos dados(JSON)
const catalogo = [
  {
    id: 1,
    titulo: "Reacher",
    tipo: "serie",
    ano: 2022,
    generos: ["ação", "crime"],
    nota: 8.7,
    assistido: true,
  },

  {
    id: 2,
    titulo: "Cães de Caça",
    tipo: "serie",
    ano: 2023,
    generos: ["ação", "drama"],
    nota: 8.1,
    assistido: true,
  },

  {
    id: 3,
    titulo: "Vincenzo",
    tipo: "serie",
    ano: 2021,
    generos: ["crime", "comédia"],
    nota: 8.4,
    assistido: false,
  },

  {
    id: 4,
    titulo: "The Boys",
    tipo: "serie",
    ano: 2019,
    generos: ["ação", "ficção científica"],
    nota: 9.1,
    assistido: true,
  },

  {
    id: 5,
    titulo: "Até o Último Homem",
    tipo: "filme",
    ano: 2016,
    generos: ["guerra", "drama"],
    nota: 8.8,
    assistido: true,
  },

  {
    id: 6,
    titulo: "Telefone Preto",
    tipo: "filme",
    ano: 2021,
    generos: ["terror", "suspense"],
    nota: 7.0,
    assistido: false,
  },

  {
    id: 7,
    titulo: "Clube da Luta",
    tipo: "filme",
    ano: 1999,
    generos: ["drama"],
    nota: 8.8,
    assistido: true,
  },

  {
    id: 8,
    titulo: "Invencível",
    tipo: "serie",
    ano: 2021,
    generos: ["animação", "ação"],
    nota: 8.7,
    assistido: false,
  },
];

//B2 - Acesso a leitura de dados
console.log(catalogo);

console.log(catalogo[0].titulo);

console.log(catalogo[catalogo.length - 1].ano);

if (catalogo[2].generos[1]) {
  console.log(catalogo[2].generos[1]);
} else {
  console.log("O terceiro item possui apenas um gênero.");
}

//B3 - Iterações com iterators
catalogo.forEach((item) => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

const titulosEmCaixaAlta = catalogo.map((item) => {
  return item.titulo.toUpperCase();
});
console.log(titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter((item) => {
  return item.assistido === false;
});

const itemNotaAlta = catalogo.find((item) => {
  return item.nota >= 9;
});

if (itemNotaAlta) {
  console.log(`Título: ${itemNotaAlta.titulo}`);
  console.log(`Nota: ${itemNotaAlta.nota}`);
} else {
  console.log("Nenhum item encontrado.");
}

// média geral
const somaNotas = catalogo.reduce((acumulador, item) => {
  return acumulador + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;

// média assistidos
const assistidos = catalogo.filter((item) => {
  return item.assistido === true;
});

const somaAssistidos = assistidos.reduce((acumulador, item) => {
  return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log(`Média geral: ${mediaGeral.toFixed(2)}`);
console.log(`Média dos assistidos: ${mediaAssistidos.toFixed(2)}`);

// some
const existeItemAntigo = catalogo.some((item) => {
  return item.ano < 2000;
});

// every
const todosTemGenero = catalogo.every((item) => {
  return item.generos.length > 0;
});

console.log(`Existe item antes de 2000? ${existeItemAntigo}`);

console.log(`Todos possuem pelo menos 1 gênero? ${todosTemGenero}`);

// B4 - SAÍDA NA TELA (DOM)

const output = document.getElementById("output");

// quantidade de filmes
const quantidadeFilmes = catalogo.filter((item) => {
  return item.tipo === "filme";
}).length;

// quantidade de séries
const quantidadeSeries = catalogo.filter((item) => {
  return item.tipo === "serie";
}).length;

// ranking top 3
const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

let rankingHTML = "";

ranking.forEach((item) => {
  rankingHTML += `<li>${item.titulo} - Nota ${item.nota}</li>`;
});

output.innerHTML = `
    <h2>Resumo do Catálogo</h2>

    <p><strong>Total de itens:</strong> ${catalogo.length}</p>

    <p><strong>Quantidade de filmes:</strong> ${quantidadeFilmes}</p>

    <p><strong>Quantidade de séries:</strong> ${quantidadeSeries}</p>

    <p><strong>Quantidade de não assistidos:</strong> ${naoAssistidos.length}</p>

    <p><strong>Média geral:</strong> ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3 maiores notas</h3>

    <ul>
        ${rankingHTML}
    </ul>
`;
