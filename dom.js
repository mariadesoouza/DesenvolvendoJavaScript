console.log("teste")

let  nomeUsuario = document.getElementById("nomeUsuario"); //Armazena a info capturada do HTML, dentro da variavel nomeUsuario.

let botao = document.getElementById("botao");
let conteudodotexto = document.getElementById("conteudodotexto")
let conteudomedia = document.getElementById("conteudomedia")

botao.addEventListener("click", () => {
    // console.log(nomeUsuario.value);
    conteudodotexto.innerHTML = nomeUsuario.value;



    let nota1 = parseInt(document.getElementById("nota1").value);
    let nota2 = parseInt(document.getElementById("nota2").value);
    let nota3 = parseInt(document.getElementById("nota3").value);
    let nota4 = parseInt(document.getElementById("nota4").value);

    let media = ((nota1 + nota2 + nota3 + nota4) / 4);

    conteudomedia.innerHTML = media;

}) //Evento de escuta, quando clicar 

