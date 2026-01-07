/* // Laço de repetição FOR

let numero = 6;

for(let i = 0; i < numero; i++){
    console.log(`O número é ${i}`)
} */

//TABUADA

/* let numeroUsuario = parseInt(prompt(`Digite o número da tabuada que deseja saber:`));
let numero = 11

for(let i = 0; i < numero; i++){
    let tabuada = numeroUsuario * i
    console.log(`Tabuada: ${numeroUsuario} x ${i} = ${tabuada}`)
} */

/* //ARRAYS

let alunos = ["Perim", "Maria", "Agatha", "Felipe", "Vitor", "Sara"]
let idades = [20, 20, 17, 18, 19]

for(i=0; i < alunos.length; i++){
    console.log(alunos[i])
} */

//BOMBA TIME

let tempo = parseInt(prompt(`Digite quanto tempo a bomba deve estourar:`));

if (tempo < 0){
    console.log("Valor inválido")
}else{
    for(let i = tempo; i >= 0; i--){
        if (i == 0){
            console.log("bumm!!")
    } else{
        console.log(i)
    }
} 

}

