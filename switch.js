let mesada = parseInt(prompt("Qual o valor da sua mesada?"))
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
