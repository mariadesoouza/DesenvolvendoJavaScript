/* let mesada = parseInt(prompt("Qual o valor da sua mesada?"))
let opcao = parseInt(prompt("Escolha: \n1-Comprar\n2-Apenas olhar"))
let valorCompra = 0

    
    switch(opcao){
        case 1:
            valorCompra = parseInt(prompt("Qual valor você deseja comprar?"))
            let saldo = mesada - valorCompra

            if(valorCompra>mesada){
                console.log("Saldo insuficiente")
            }
            else{
                console.log(`Sua compra foi efetuada com sucesso, seu saldo é de: ${saldo}`)
            }
        break
        
        case 2:
            console.log("Fique a vontade")
        break

        default:
            alert("Opção Inválida")
    }

/* let fruta = parseInt(prompt("Selecione a fruta desejada:\n1-Maça \n2-Kiwi\n3-Melancia"))

    switch (fruta){
       case 1:
        console.log("Não vendemos essa fruta aqui") 
        break

        case 2: 
        console.log("Estamos com escassez de kiwi")
        break

        case 3: 
        console.log("Aqui está, são 3 reais o kilo")
        break

        default: alert("Erro, tente novamente")
    } */
/* switch(escolhaUsuario){
    case 1: 
        let valorSaque = parseInt(prompt("1-Poupança\n2-Caixinha\n3-Corrente"))    

        switch(valorSaque){

            case 1:
                console.log("Temos: Brigadeiro, Chocolate e Bala de Goma");
            break
            case 2:
                console.log("Temos: Coca, Suco e Energético");
            break
            default:
                alert("Digite um número entre 1 a 3")} 
                
}*/

//Valor Produto

/* let valorProduto = 1;
let quantidadeCompra= parseInt(prompt("Quantos produtos deseja comprar?"));
let valorFinal = valorProduto * quantidadeCompra;

if(quantidadeCompra > 6){
    valorFinal = valorFinal- (valorFinal * 0.05)
}

console.log(valorFinal)

let pagamento = parseInt(prompt("Como deseja realizar o pagamento? \n1-À prazo \n2-À vista"));

switch(pagamento){
    case 1:
        let parcelas = parseInt(prompt("Em quantas parcelas?\n1-\n2\n3"))
        let valorParcelas = valorFinal / parcelas;
        alert(`O valor total da sua compra foi R$${valorFinal}\nDividido em ${parcelas} parcelas de R$${valorParcelas.toFixed(2)}`)
        break;

    case 2:
        valorFinal = valorFinal - (valorFinal * 0.03);
        alert(`O valor total da sua compra foi: R$${valorFinal.toFixed(2)}`);
} */

let saldo = parseInt(prompt("Qual o seu saldo bancário?"))
let opcao = parseInt(prompt("Escolha: \n1-Saque\n2-Depósito\n3-Transferência"))
let valorCompra = 0
    
    switch(opcao){
        case 1:
            let valorCompra = parseInt(prompt("Qual valor você deseja sacar?"))
            let saldocompra = saldo - valorCompra

            if(valorCompra>saldo){
                console.log("Saldo insuficiente")
            }else{
                console.log(`Saque efetuado com sucesso, seu saldo é de: R$${saldocompra}`)
            }
        break
        
        case 2:
            let valorDeposito = parseInt(prompt("Qual valor você deseja depositar?"))
            let saldoDeposito = saldo + valorDeposito
            console.log(`Deposito efetuado com sucesso, seu saldo atual é de: R$${saldoDeposito}`)
        break
        
        case 3:
            let escolhas = parseInt(prompt("Escolha: \n1-PIX\n2-TED"))
            switch(escolhas){
                case 1:
                    let valorTransferencia = parseInt(prompt("Qual valor você deseja transferir?"))
                    let saldopix = saldo - valorTransferencia
                    
                    if(valorTransferencia > saldo){
                        console.log("Saldo insuficiente")
                    }else{
                    console.log(`Transferencia feita com sucesso, seu saldo é de: R$${saldopix}`)
                    }
                break

                case 2:
                    let valorTransferenciaTed = parseInt(prompt("Qual valor você deseja transferir?"))
                    let saldoTed = saldo - (valorTransferenciaTed + 9.8)
                    
                    if(saldo < (valorTransferenciaTed + 9.8)){
                        console.log("Saldo insuficiente")
                    }else{
                    console.log(`Transferencia feita com sucesso, seu saldo é de: R$${saldoTed.toFixed(2)}`)
                    }
                break
            }
        break
        default:
            alert("Opção Inválida")
        
    }