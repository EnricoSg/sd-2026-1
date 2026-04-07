// no caso do Objeto as chaves sempre sao strings
let pessoa = {
    nome: "Enrico",
    idade: 22,
    profissao: "Estudante",
    endereco:{
        rua: "Rua A",
        numero: 123,
    }
}

// console.log(pessoa.nome)
// console.log(pessoa["idade"])
// console.log(pessoa.endereco.rua)


for (let chave in pessoa){
    console.log(`${chave}: ${pessoa[chave]}`)
}


/*transforma o objeto em array*/console.log(Object.entries(pessoa))