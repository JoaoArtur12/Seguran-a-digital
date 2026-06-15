let tamanho = 12;

const tamanhoTexto = document.getElementById("tamanho");
const barra = document.getElementById("barra");
const forcaTexto = document.getElementById("forca");
const campoSenha = document.getElementById("senha");

document.getElementById("mais").addEventListener("click", () => {
    tamanho++;
    tamanhoTexto.textContent = tamanho;
    atualizarForca();
});

document.getElementById("menos").addEventListener("click", () => {
    if (tamanho > 4) {
        tamanho--;
        tamanhoTexto.textContent = tamanho;
        atualizarForca();
    }
});

function gerarSenha() {

    let caracteres = "";

    if (document.getElementById("upper").checked)
        caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (document.getElementById("lower").checked)
        caracteres += "abcdefghijklmnopqrstuvwxyz";

    if (document.getElementById("number").checked)
        caracteres += "0123456789";

    if (document.getElementById("symbol").checked)
        caracteres += "!@#$%&*()-_=+[]{}<>?/";

    if (caracteres === "") {
        alert("Selecione pelo menos uma opção.");
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanho; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[indice];
    }

    campoSenha.value = senha;

    atualizarForca();
}

function atualizarForca() {

    let pontos = 0;

    if (document.getElementById("upper").checked) pontos++;
    if (document.getElementById("lower").checked) pontos++;
    if (document.getElementById("number").checked) pontos++;
    if (document.getElementById("symbol").checked) pontos++;

    if (tamanho >= 12) pontos++;
    if (tamanho >= 16) pontos++;

    if (pontos <= 2) {
        barra.style.width = "25%";
        barra.style.background = "red";
        forcaTexto.textContent = "Fraca";
    }
    else if (pontos <= 4) {
        barra.style.width = "60%";
        barra.style.background = "orange";
        forcaTexto.textContent = "Média";
    }
    else {
        barra.style.width = "100%";
        barra.style.background = "lime";
        forcaTexto.textContent = "Forte";
    }
}

document.querySelectorAll("input[type='checkbox']").forEach(item => {
    item.addEventListener("change", atualizarForca);
});

gerarSenha();