// While

/* let opcaoUsuario;
let numeroUsuario = 1; */

/*
while (numeroUsuario <= 10) {
    console.log(`Seu número é ${numeroUsuario}`);
    numeroUsuario++;
} */

/* while (opcaoUsuario != 1) {
    opcaoUsuario = parseInt(prompt("Deseja encerrar?\n1-Sim\n2-Não"))
} */

/* do {
     opcaoUsuario = parseInt(prompt("Deseja encerrar?\n1-Sim\n2-Não"))
} while (opcaoUsuario != 1); */

// CAIXA PADARIA

/* let totalCompra = 0;
let encerrar = 0;

while (encerrar != 2) {

let preçoDoProduto = parseInt(prompt("Informe o valor do produto:"));
totalCompra +=  preçoDoProduto
    
encerrar = parseInt(prompt("Deseja continuar sua compra?\n1-Sim\n2-Não."))

}

alert(`O total da compra é: ${totalCompra}`) */

//Maior numero

/* let contador = 1;
let maiorNumero = 0;

while (contador < 6) {
    let numeroUsuario = parseInt(prompt(`Digite o ${contador} número`))
    
    if (numeroUsuario > maiorNumero) {
        maiorNumero = numeroUsuario
    }
    
    contador++

}

alert(`O maior número digitado${maiorNumero}`)
 */

//Calculadora

/* let numero1 = 0
let numero2 = 0
let continuar = 1
operacao = 0

while (continuar == 1) {

    let numero1 = parseInt(prompt("Digite seu primeiro numero:"))
    let operacao = parseInt(prompt("Voce deseja: \n1- Multiplicar\n2-Dividir\n3-Somar\n4-Diminuir"))
    let numero2 = parseInt(prompt("Digite seu segundo numero:"))
    let novoNumero = 0

    switch (operacao) {
        case 1:
            novoNumero1 = numero1 * numero2
            alert (`O seu número é ${novoNumero1}`)
            break;
        
        case 2:
            novoNumero2 = numero1 / numero2
            alert (`O seu número é ${novoNumero2}`)
            break;

        case 3:
            novoNumero3 = numero1 + numero2
            alert (`O seu número é ${novoNumero3}`)
            break

        case 4: 
            novoNumero4 = numero1 - numero2
            alert (`O seu número é ${novoNumero4}`)
            break

        default:
            alert(`Operação Inválida`)
            break;
    }

   continuar = parseInt(prompt("Deseja realizar um novo calculo?\n1-Sim\n2-Não"))
} */

//JavaScript para baixinhos

let Numpatinhos = parseInt(prompt(`Número de patinhos que foram passear?`))
let contador = Numpatinhos

while (Numpatinhos > 2) {
    let patos = Numpatinhos - 1;
    alert(`${Numpatinhos} patinhos foram passear\nAlém das montanhas para brincar\nA mamãe gritou: Quack, quack, quack, quack\nMas só ${patos} patinhos voltaram de lá`)
    Numpatinhos--
}

while (Numpatinhos > 1) {
    let patos = Numpatinhos - 1;
    alert(`${Numpatinhos} patinhos foram passear\nAlém das montanhas para brincar\nA mamãe gritou: Quack, quack, quack, quack\nMas só ${patos} patinho voltou de lá`)
    Numpatinhos--
}

while (Numpatinhos > 0) {
    let patos = Numpatinhos - 1;
    alert(`${Numpatinhos} patinho foi passear\nAlém das montanhas para brincar\nA mamãe gritou: Quack, quack, quack, quack\nMas nenhum patinho voltou de lá`)
    Numpatinhos--
}

alert(`A mamãe patinha foi procurar\nAlém das montanhas na beira do mar\nA mamãe gritou: Quack, quack, quack, quack\nE os ${contador} patinhos voltaram de lá`)