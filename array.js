// Arrays eh uma lista ordenada onde cada elemento do array pode ser acessado atraves do indice
//Arrays [4] [11] [15] [9]
//        0    1   2    3


let numeros = [10, 20, 30, 40]

console.log(numeros[0])
console.log(numeros[2])


let frutas = ["Mamao", "Melao", "Morango", "Maracuja"]

/*eh adicionado no final */frutas.push("Uva")
/*adiciona no comeco*/frutas.unshift("Goiaba")


/*remove o ultimo elemento da lista*/ frutas.pop()
/*remove o primeiro elemento da lista*/ frutas.shift()

 /*o primeiro define em qual comeca e o segundo eh o quanto ele remove*/frutas.splice(0,4)
 console.log(frutas)

/*fala linha por linha do array*/ frutas.forEach(( fruta, index) =>{
    console.log(`${index}: ${fruta}`)

 }
 )

/*coisas q o JavaScript e Pyhthon aceitam na lista/array*/
let misto = [42, "Texto", true, {nome: "Enrico"}, [1, 2 ,3]]

console.log(frutas[frutas.length] -1)

for (let i = 0; i < frutas.length; i++){
    console.log(`Indice ${i}: para a fruta ${frutas[i]}`)
}

for (let fruta of frutas){
    console.log(fruta)
}


for (let indice in frutas){
    console.log(`Indice ${indice}: para a fruta ${frutas[indice]}`)}
    