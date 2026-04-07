//SET nao permite repeticao
let conj = new Set([1,2,3,4,6,6])

console.log(conj)

/*adiciona o elemento solicitado*/conj.add(7)
/*nao adiciona se for repetido*/conj.add(2)

/*deleta o elemento solicitado*/conj.delete(3)

/*imprime elemento por elemento*/conj.forEach(valor => console.log(valor))

/*para perguntar se tem esse elemento*/ console.log(conj.has(2))

// /*para limpar tudo*/conj.clear()
console.log(conj)