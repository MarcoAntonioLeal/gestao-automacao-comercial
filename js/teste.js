const palavra = '00001021'
const novaPalavra = palavra.split('')

while(novaPalavra[0] == 0) {
    novaPalavra.shift()
} 


console.log(novaPalavra)
