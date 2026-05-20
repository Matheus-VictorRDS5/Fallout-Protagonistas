// Lista de redes sociais com nome e imagem local
const protagonistas = [
  { nome: "Vault-Dweler", imagem: "img/Vault-Dweller.jpg" },
  { nome: "Chosen-One",   imagem: "img/Chosen-One.jpg"   },
  { nome: "Warrior",    imagem: "img/Warrior.jpg"    },
  { nome: "Lone-Wonderer",         imagem: "img/Lone-Wonderer.jpg"         },
  { nome: "Courier",   imagem: "img/Courier.jpg"   },
  { nome: "Sole-Survival",    imagem: "img/Sole-Survival.jpg"    },
];

// Começa todos os votos zerados
const votos = new Array(protagonistas.length).fill(0);

// Guarda qual par está sendo exibido agora
let indice1, indice2;

// Seleciona os elementos da página
const cartao1    = document.getElementById("cartao1");
const cartao2    = document.getElementById("cartao2");
const resultado  = document.getElementById("resultado");
const barras     = document.getElementById("barras");
const avisoProx  = document.getElementById("proximo-aviso");

// Sorteia um novo par de redes sociais diferentes
function sortearPar() {
  indice1 = Math.floor(Math.random() * protagonistas.length);
  do {
    indice2 = Math.floor(Math.random() * protagonistas.length);
  } while (indice2 === indice1);

  // Atualiza cartão 1
  cartao1.querySelector("img").src = protagonistas[indice1].imagem;
  cartao1.querySelector("p").textContent = protagonistas[indice1].nome;

  // Atualiza cartão 2
  cartao2.querySelector("img").src = protagonistas[indice2].imagem;
  cartao2.querySelector("p").textContent = protagonistas[indice2].nome;

  // Esconde o resultado da rodada anterior
  resultado.style.display = "none";

  // Habilita os cliques nos cartões
  cartao1.style.pointerEvents = "auto";
  cartao2.style.pointerEvents = "auto";
}

// Registra o voto e mostra o placar por 3 segundos
function votar(indiceVencedor) {
  votos[indiceVencedor]++;

  // Desabilita cliques enquanto o resultado aparece
  cartao1.style.pointerEvents = "none";
  cartao2.style.pointerEvents = "none";

  mostrarResultado();

  // Aguarda 3 segundos e sorteia o próximo par
  let segundos = 3;
  avisoProx.textContent = `Próxima dupla em ${segundos}s...`;

  const contagem = setInterval(() => {
    segundos--;
    if (segundos > 0) {
      avisoProx.textContent = `Próxima dupla em ${segundos}s...`;
    } else {
      clearInterval(contagem);
      sortearPar();
    }
  }, 1000); //em milisegundos
}

// Monta o placar com barras de progresso
function mostrarResultado() {
  const totalVotos = votos.reduce((soma, v) => soma + v, 0);

  barras.innerHTML = ""; // Limpa as barras anteriores

  protagonistas.forEach((protagonista, i) => {
    const percentual = totalVotos > 0 ? (votos[i] / totalVotos) * 100 : 0;

    const item = document.createElement("div");
    item.classList.add("barra-item");

    item.innerHTML = `
      <span class="nome">${protagonista.nome}</span>
      <div class="barra-fundo">
        <div class="barra-preenchida" style="width: ${percentual}%"></div>
      </div>
      <span class="votos">${votos[i]}</span>
    `;

    barras.appendChild(item);
  });

  resultado.style.display = "block";
}

// Inicia o jogo quando a página carregar
sortearPar();