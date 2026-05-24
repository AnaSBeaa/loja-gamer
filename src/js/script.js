// Ano no rodapé
var anoRodape = document.getElementById("footer-year");
if (anoRodape) {
  anoRodape.textContent = new Date().getFullYear();
}

// Menu mobile
var botaoMenu = document.querySelector(".btn-menu");
var menu = document.querySelector(".menu");

if (botaoMenu && menu) {
  botaoMenu.onclick = function () {
    menu.classList.toggle("aberto");
  };
}

// Formulário de contato
var formulario = document.getElementById("contact-form");
var mensagem = document.getElementById("form-message");

if (formulario && mensagem) {
  formulario.onsubmit = function (evento) {
    evento.preventDefault();

    var nome = formulario.nome.value;
    var email = formulario.email.value;
    var descricao = formulario.descricao.value;

    if (nome === "" || email === "" || descricao === "") {
      mostrarMensagem("Preencha todos os campos.", "erro");
      return;
    }

    if (email.indexOf("@") === -1) {
      mostrarMensagem("Digite um e-mail válido.", "erro");
      return;
    }

    mostrarMensagem("Mensagem enviada com sucesso! Obrigado, " + nome + ".", "ok");
    formulario.reset();
  };
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem-form " + tipo;
}
