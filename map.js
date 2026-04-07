let mapa = new Map()

/*adiciona valor ao mapa*/mapa.set("nome", "Enrico")
mapa.set(42, "Numero como chave")
mapa.set(false, "Chave booleana")

console.log(mapa.get("nome"))

/*has faz a pergunta TEM? ai retorna true ou false*/console.log(mapa.has(true))

// mapa.forEach((valor, chave) => {
//     console.log(`${chave} : ${valor}`)
// })


if(mapa.has(false)){
    console.log(mapa.get(false))
}


for(const[chave, valor] of mapa){
    if(valor == "f") {
        console.log(chave, valor)
        break
    }
}


console.log(mapa.size)


// /*para deletar, vc passa oq vc passou antes*/mapa.delete(false)
// /*para remover tudo*/ mapa.clear()