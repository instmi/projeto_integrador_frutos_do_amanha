// Entrar & Criar conta
const entrarConta = document.querySelector('#entrar');
const criarConta = document.querySelector('#criarConta');

criarConta.addEventListener("click", selecionaCriarConta);
entrarConta.addEventListener("click", selectionaEntrarConta);

function selecionaCriarConta() {
    entrarConta.classList.remove("acessoNav-selecionado");
    criarConta.classList.add("acessoNav-selecionado");
}
function selectionaEntrarConta() {
    criarConta.classList.remove("acessoNav-selecionado");
    entrarConta.classList.add("acessoNav-selecionado");
}

// Entrar na conta
const form = document.querySelector("form");
form.addEventListener("submit", entraNaConta)
function entraNaConta(e) {
    e.preventDefault();

    const email = form.email.value;
    const senha = form.senha.value;

    // Verifica campos vazios
    if (email==0 || senha==0) {
        window.alert("O(s) campo(s) de e-mail e/ou senha não podem ficar vazios")
        return
    }
    
    if (email=="maria.trindade@voluntario.ongfda.com.br" && senha==123) {
        window.location.href = "../pages/principal.html"
    } else {
        window.alert("E-mail e/ou senha errado(s). Redefina sua senha ou faça seu cadastro")
    }
}