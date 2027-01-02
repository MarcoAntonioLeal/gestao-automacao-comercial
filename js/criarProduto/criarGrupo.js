/*---------------- Abaixo para grupo ---------------*/

// -- validação do value do campo de grupos -- // 
const inputGrupos = document.querySelector('#grupo')
const grupoOptions = document.querySelectorAll('#grupos option')

inputGrupos.addEventListener('change', () => {
    let grupoValue = [...grupoOptions].map(option => option.value)

    if(!grupoValue.includes(inputGrupos.value)) {
        inputGrupos.value = ''
    }
})

// -- manter btn toogle com menu sempre fechado -- //
const modalGrupo = document.querySelector('#staticGrupo')
const menuGrupo = document.querySelector('#menuGrupo')

modalGrupo.addEventListener('hidden.bs.modal', () => {
    menuGrupo.classList.remove('show')
})

// -- menu grupo -- //
function add_disabled(...btns) {
    btns.forEach(btn => {btn.classList.add('disabled')})
}

function remove_disabled(...btns) {
    btns.forEach(btn => {btn.classList.remove('disabled')})
}

const btnNovoGp = document.querySelector('.btn-novo-gp')
const btnCancelarGp = document.querySelector('.btn-cancelar-gp')
const btnSalvarGp = document.querySelector('.btn-salvar-gp')
const btnExcluirGp = document.querySelector('.btn-excluir-gp')
const nomeGrupo = document.querySelector('#nomeGrupo')
const grupo = document.querySelectorAll('.grupo')

//ao entrar no modulo de grupo
const btnAbrirModalGp = document.querySelector('.action-grupo')
btnAbrirModalGp.addEventListener('click', () => {

    add_disabled(btnCancelarGp, btnSalvarGp, btnExcluirGp, nomeGrupo)

    nomeGrupo.value = ''

    remove_disabled(btnNovoGp)
    grupo.forEach(element => element.checked = '')
    grupo.forEach(element => element.classList.remove('disabled'))
})

document.addEventListener('click', event => {
    const btnMenuGp = event.target.closest('.btn-menu-gp')
    if(!btnMenuGp) return

    const btnMenuGpData = btnMenuGp.dataset.btnMenuGp

    //novo grupo
    if(btnMenuGpData === 'novo') {
        remove_disabled(btnCancelarGp, nomeGrupo)
        add_disabled(btnNovoGp, btnExcluirGp)
        grupo.forEach(element => element.checked = '')
        grupo.forEach(element => element.classList.add('disabled'))
        nomeGrupo.focus()
        
    //cancelar grupo
    } else if(btnMenuGpData === 'cancelar') {

        add_disabled(btnCancelarGp, btnSalvarGp, btnExcluirGp, nomeGrupo)

        nomeGrupo.value = ''

        remove_disabled(btnNovoGp)
        grupo.forEach(element => element.checked = '')
        grupo.forEach(element => element.classList.remove('disabled'))
        
    //salvar grupo
    } else if(btnMenuGpData === 'salvar') {
        remove_disabled(btnNovoGp)
        grupo.forEach(element => element.classList.remove('disabled'))
        
        nomeGrupo.value = ''
        
        add_disabled(btnSalvarGp, btnCancelarGp, nomeGrupo)

    //excluir grupo
    } else if(btnMenuGpData === 'excluir') {
        remove_disabled(btnNovoGp)

        grupo.forEach(element => element.checked = '')
        
        add_disabled(btnExcluirGp, btnCancelarGp)
    }
})

//input grupo
grupo.forEach(event => {
    event.addEventListener('change', () => {
        remove_disabled(btnExcluirGp, btnCancelarGp)
        add_disabled(btnNovoGp)
    })
})

//evento para liberar o botao de salvar de grupo
nomeGrupo.addEventListener('input', () => {
    if(nomeGrupo.value.trim() === '') {
        add_disabled(btnSalvarGp)
    } else {
        remove_disabled(btnSalvarGp)
    }
})