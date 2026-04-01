const readline = require("readline")
/* - Variaveis em JavaScript sao Case-Sensitive nome e NOME sao variaveis diferentes
   - Variaveis em JavaScript tem suport a UNICODE, ou seja, podem conter caracteres acentuados e emojis
*/
// nome_completo snake_case
// nomeCompleto  camelCase utilizado para variaveis e funcoes no JavaScript
// NomeCompleto  PascalCase

// Declaracao de variaveis

// Variaveis globais
let sobrenome = "Silva"

if (true) {
    //var nome = "Maria" // var tem escopo global ou de funcao, pode ser redeclarada e reatribuida
    //var nome = "Enrico"
    //let sobrenome = "Souza" // let tem escopo de bloco, nao pode ser redeclarada, mas pode ser reatribuida
    //sobrenome = "Sganzerla"
    //console.log(sobrenome)
    //const idade = 40 // const tem escopo de bloco, nao pode ser redeclarada e nem reatribuida
    // idade = 39
    // idade = 25 // const tem escopo de bloco, nao pode ser redeclarada e nem reatribuida
}

//console.log(sobrenome) // Maria
//console.log(sobrenome) // Silva
//console.log(idade) // 30

// elevacao
// console.log(x)
// var x = 10;

// function criar(){
//     let nome = "Matheus"
//     return{
//         getNome() {return nome}
//     }
// }

// const cr = criar()
// console.log(cr.getNome())



const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question("Digite seu nome: ", (nome) => {
    console.log("opa " + nome)
})



nome = "Danilo"
numero = 45
numero_decimal - 16.2
logico = true
entrada = null 
valor = undefined
usuario = {nome: "Danilo", idade: 40}
frutas = ["maca", "uva", "banana"]

// String -> Numero

let  num1 = "35"
Number(num1) // saida numerp -> 35
let num = Number("42")  // saida numero -> 42

let float = parseFloat("3.14");  // saida numero -> 3.14
let inteiro = parseInt("10.5")  // saida numero -> 10

// Numero -> String

let str = String(100) // "100"
let str2 = (12).toString() // "12"

// Boolen -> Numero

console.log(Number(true)) // 1
console.log(Number(false)) // 0

//Literais em JavaScript

let texto = "Isso eh uma string"
console.log("String literal")
let template = `Ola, ${nome}`

let fruta = "uva"
let frutas = ["Maca", "Mamao", "Melao"]

let ligado = true
let desligado = false

let pessoa = {
    nome: "Ana",
    idade: "30"
}
