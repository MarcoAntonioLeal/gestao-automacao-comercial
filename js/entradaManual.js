//Para manter o formulário sempre aberto
document.addEventListener("DOMContentLoaded", () => {

    const collapse = bootstrap.Collapse.getOrCreateInstance(form, {
        toggle: false
    })

    collapse.show()
})

const btnTogglerSecCadastro = document.querySelector('#btn-toggler-sec-cadastro')

btnTogglerSecCadastro.addEventListener('click', () => {
    btnTogglerSecCadastro.classList.toggle('btn-toggler-show')
})

//Validações dos campos de números
const codigo = document.querySelector('#codigo')
codigo.addEventListener('input', element => {
    element.target.value = element.target.value.replace(/\D/g, '')
})

const novoEstoque = document.querySelector('#novoEst')
novoEstoque.addEventListener('input', element => {
    element.target.value = element.target.value
        .replace(/[^0-9,.]/g, '') // apenas numeros
        .replace(/\./g, ',') // troca ponto por virgula
        .replace(/,(?=.*[,])/g, '') // uma virgula somente
        .replace(/(,\d{3})\d+/g, '$1') // três casas decimais
})

const novoCusto = document.querySelector('#novoCusto')
novoCusto.addEventListener('input', element => {
    element.target.value = element.target.value
        .replace(/[^0-9,.]/g, '') // apenas numeros
        .replace(/\./g, ',') // troca ponto por virgula
        .replace(/,(?=.*[,])/g, '') // uma virgula somente
        .replace(/(,\d{2})\d+/g, '$1') // duas casas decimais
})

const novoPreco = document.querySelector('#novoPreco')
novoPreco.addEventListener('input', element => {
    element.target.value = element.target.value
        .replace(/[^0-9,.]/g, '') // apenas numeros
        .replace(/\./g, ',') // troca ponto por virgula
        .replace(/,(?=.*[,])/g, '') // uma virgula somente
        .replace(/(,\d{2})\d+/g, '$1') // duas casas decimais
})

//Envio das informações
const form = document.querySelector('form')

function zeroParaValorSemVirgula(valor) {

    if(!String(valor.value).includes(',')) {
        let estoqueInArray = [...valor.value]

        while(estoqueInArray[0] == 0) {
            estoqueInArray.splice(0, 1)
        }

        while(estoqueInArray[estoqueInArray.length - 1] == 0) {
           estoqueInArray.splice(-1, 1)
        }

        if(estoqueInArray.every(value => value == 0)) {
            valor.value = 0
            
        } else { 
            valor.value = estoqueInArray.join('')
        }
    }
}

function zeroParaValorComVirgula(valor) {
    if(String(valor.value).includes(',')) {
        let allValueZero = [...valor.value.replace(',', '')].every(value => value == 0)
        let estoqueInArray = [...valor.value]
        
        while(estoqueInArray[0] == 0) {
            estoqueInArray.splice(0, 1)
        }

        while(estoqueInArray[estoqueInArray.length - 1] == 0) {
            estoqueInArray.splice(-1, 1)
        }

        //Para virgula no final     
        if(estoqueInArray[estoqueInArray.length - 1] == ',') {
            estoqueInArray.pop()
            valor.value = estoqueInArray.join('')
              
        //Para virgula no início    
        } else if(estoqueInArray[0] == ',') {
            valor.value =
            estoqueInArray.join('').
            padStart(estoqueInArray.length + 1, '0')
               
        } else {
            valor.value = estoqueInArray.join('')
        }

        if(allValueZero) {valor.value = 0}
    }
}

document.addEventListener('click', element => {

    const btnSalvar = element.target.closest('.btn-salvar')
    if(!btnSalvar) return

    if(form.reportValidity()) {
        
        if(novoEstoque.value.startsWith(',') && novoEstoque.value.length === 1) return

        //Custo
        if((novoCusto.value.startsWith(',') && novoCusto.value.length === 1) || novoCusto.value == '') {
            novoCusto.value = ''

        } else {
            zeroParaValorSemVirgula(novoCusto)
            zeroParaValorComVirgula(novoCusto)
        }

        //Preco
        if((novoPreco.value.startsWith(',') && novoPreco.value.length === 1) || novoPreco.value == '') {
            novoPreco.value = ''

        } else {
            zeroParaValorSemVirgula(novoPreco)
            zeroParaValorComVirgula(novoPreco)
        }

        //Estoque
        zeroParaValorSemVirgula(novoEstoque)
        zeroParaValorComVirgula(novoEstoque)
    
        form.submit()
    }
    novoEstoque.value = ''
})