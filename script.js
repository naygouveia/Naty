document.addEventListener("DOMContentLoaded", () => {
  const botoesComprar = document.querySelectorAll(".produto__comprar");
  const contador = document.getElementById("contador");
  const aviso = document.getElementById("aviso");

  let totalItens = 0;
  let temporizadorAviso = null;

  function mostrarAviso(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add("visivel");

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => {
      aviso.classList.remove("visivel");
    }, 2200);
  }

  botoesComprar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const nomeProduto = botao.dataset.produto;

      totalItens += 1;
      contador.textContent = totalItens;

      mostrarAviso(`"${nomeProduto}" adicionado à sacola`);
    });
  });
});
