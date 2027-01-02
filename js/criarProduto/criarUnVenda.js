/*---------------- Para unidade de venda ---------------*/

// -- manter btn toogle com menu sempre fechado -- //
const modalUnVd = document.querySelector('#staticUnVd')
const menuUnVd = document.querySelector('#menuUnVd')

modalUnVd.addEventListener('hidden.bs.modal', () => {
    menuUnVd.classList.remove('show')
})

// -- menu unidade de venda -- //
const btnNovaUnVd = document.querySelector('.btn-nova-unVd')
const btnCancelarUnVd = document.querySelector('.btn-cancelar-unVd')
const btnSalvarUnVd = document.querySelector('.btn-salvar-unVd')
const btnExcluirUnVd = document.querySelector('.btn-excluir-unVd ')
const nomeUnVd = document.querySelector('#nomeUnVd')
const unidadeVenda = document.querySelectorAll('.unidadeVenda')

//ao entrar no modulo de unidade de venda
const btnAbrirModalUnVd = document.querySelector('.action-un-vd')
btnAbrirModalUnVd.addEventListener('click', () => {

    add_disabled(btnCancelarUnVd, btnSalvarUnVd, btnExcluirUnVd, nomeUnVd)

    nomeUnVd.value = ''

    remove_disabled(btnNovaUnVd)
    unidadeVenda.forEach(element => element.checked = '')
    unidadeVenda.forEach(element => element.classList.remove('disabled'))
})

document.addEventListener('click', event => {
    const btnMenuUnVd = event.target.closest('.btn-menu-unVd')
    if(!btnMenuUnVd) return

    const btnMenuUnData = btnMenuUnVd.dataset.btnUnVd

    //nova unidade de venda
    if(btnMenuUnData === 'novo') {
        remove_disabled(btnCancelarUnVd, nomeUnVd)
        add_disabled(btnNovaUnVd, btnExcluirUnVd)
        unidadeVenda.forEach(element => element.checked = '')
        unidadeVenda.forEach(element => element.classList.add('disabled'))
        nomeUnVd.focus()
        
    //cancelar unidade de venda
    } else if(btnMenuUnData === 'cancelar') {

        add_disabled(btnCancelarUnVd, btnSalvarUnVd, btnExcluirUnVd, nomeUnVd)

        nomeUnVd.value = ''

        remove_disabled(btnNovaUnVd)
        unidadeVenda.forEach(element => element.checked = '')
        unidadeVenda.forEach(element => element.classList.remove('disabled'))
        
    //salvar unidade de venda
    } else if(btnMenuUnData === 'salvar') {
        remove_disabled(btnNovaUnVd)
        unidadeVenda.forEach(element => element.classList.remove('disabled'))
        
        nomeUnVd.value = ''
        
        add_disabled(btnSalvarUnVd, btnCancelarUnVd, nomeUnVd)

    //excluir unidade de venda
    } else if(btnMenuUnData === 'excluir') {
        remove_disabled(btnNovaUnVd)

        unidadeVenda.forEach(element => element.checked = '')
        
        add_disabled(btnExcluirUnVd, btnCancelarUnVd)
    }
})

//input unidade de venda
unidadeVenda.forEach(event => {
    event.addEventListener('change', () => {
        remove_disabled(btnExcluirUnVd, btnCancelarUnVd)
        add_disabled(btnNovaUnVd)
    })
})

//evento para liberar o botao de salvar unidade de venda
nomeUnVd.addEventListener('input', () => {
    if(nomeUnVd.value.trim() === '') {
        add_disabled(btnSalvarUnVd)
    } else {
        remove_disabled(btnSalvarUnVd)
    }
})