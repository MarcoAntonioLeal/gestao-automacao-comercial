//seção novo usuário
const novoUser = document.querySelector('#novoUser')
novoUser.addEventListener('input', () => {
    novoUser.value = novoUser.value.replace(/[^a-zA-Z\u00C0-\u00FF\s]/g, '')
})

const senhaUser = document.querySelector('#senhaUser')
senhaUser.addEventListener('input', () => {
    senhaUser.value = senhaUser.value.replace(/\D/g, '')
})

const btnEyeSenha = document.querySelector('#btnEyeSenha')
const imgEyeSenha = document.querySelector('#imgEyeSenha')

btnEyeSenha.addEventListener('click', () => {
    if(senhaUser.type == 'password') {
        senhaUser.type = 'text'
        imgEyeSenha.src = '../img/eye-open.svg'

    } else {
        senhaUser.type = 'password'
        imgEyeSenha.src = '../img/eye-close.svg'
    }
})