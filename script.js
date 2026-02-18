const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const tempo = document.querySelector("#tempo");
const grid = document.querySelector(".grid");

function criarElemento(elemento, classe) {
  const el = document.createElement(elemento);

  if (classe) {
    el.className = classe;
  }

  return el;
}

function embaralharNumeros(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

function renderizarNaTela(array) {
  grid.innerHTML = "";
  array.forEach((element) => {
    const li = criarElemento("li", "item ");
    li.textContent = element;

    grid.appendChild(li);
  });
}

setInterval(() => {
  renderizarNaTela(embaralharNumeros(numeros));
}, 5000);

renderizarNaTela(embaralharNumeros(numeros));
