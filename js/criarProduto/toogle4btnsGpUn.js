/* Media Querie */
//Para os botões do menu de grupo e unidade de venda
const secModalGp = document.querySelector('#sec-modal-Gp')
const secModalUnVd = document.querySelector('#sec-modal-UnVd')

const liToggle1Gp = document.querySelector('#liToggle1Gp')
const liToggle2Gp = document.querySelector('#liToggle2Gp')
const liToggle3Gp = document.querySelector('#liToggle3Gp')
const liToggle4Gp = document.querySelector('#liToggle4Gp')

const liLinha1Gp = document.querySelector('#liLinha1Gp')
const liLinha2Gp = document.querySelector('#liLinha2Gp')
const liLinha3Gp = document.querySelector('#liLinha3Gp')

const linha1Gp = document.querySelector('#linha1Gp')
const linha2Gp = document.querySelector('#linha2Gp')
const linha3Gp = document.querySelector('#linha3Gp')

const liToggle1UnVd = document.querySelector('#liToggle1UnVd')
const liToggle2UnVd = document.querySelector('#liToggle2UnVd')
const liToggle3UnVd = document.querySelector('#liToggle3UnVd')
const liToggle4UnVd = document.querySelector('#liToggle4UnVd')

const liLinha1UnVd = document.querySelector('#liLinha1UnVd')
const liLinha2UnVd = document.querySelector('#liLinha2UnVd')
const liLinha3UnVd = document.querySelector('#liLinha3UnVd')

const linha1UnVd = document.querySelector('#linha1UnVd')
const linha2UnVd = document.querySelector('#linha2UnVd')
const linha3UnVd = document.querySelector('#linha3UnVd')

function responsividadeMenu() {
    const queryHtml = matchMedia("(max-width: 415px)")

    if (queryHtml.matches) {
        btnNovoGp.classList.add('btn')
        btnCancelarGp.classList.add('btn')
        btnSalvarGp.classList.add('btn')
        btnExcluirGp.classList.add('btn')

        btnNovaUnVd.classList.add('btn')
        btnCancelarUnVd.classList.add('btn')
        btnSalvarUnVd.classList.add('btn')
        btnExcluirUnVd.classList.add('btn')

        linha3Gp.style.display = 'none'
        linha3UnVd.style.display = 'none'
        
        liToggle1Gp.append(btnNovoGp)
        liLinha1Gp.append(linha1Gp)
        liToggle2Gp.append(btnCancelarGp)
        liLinha2Gp.append(linha2Gp)
        liToggle3Gp.append(btnSalvarGp)
        liLinha3Gp.append(linha3Gp)
        liToggle4Gp.append(btnExcluirGp)

        liToggle1UnVd.append(btnNovaUnVd)
        liLinha1UnVd.append(linha1UnVd)
        liToggle2UnVd.append(btnCancelarUnVd)
        liLinha2UnVd.append(linha2UnVd)
        liToggle3UnVd.append(btnSalvarUnVd)
        liLinha3UnVd.append(linha3UnVd)
        liToggle4UnVd.append(btnExcluirUnVd)

    } else {

        btnNovoGp.classList.remove('btn')
        btnCancelarGp.classList.remove('btn')
        btnSalvarGp.classList.remove('btn')
        btnExcluirGp.classList.remove('btn')

        btnNovaUnVd.classList.remove('btn')
        btnCancelarUnVd.classList.remove('btn')
        btnSalvarUnVd.classList.remove('btn')
        btnExcluirUnVd.classList.remove('btn')

        linha3Gp.style.display = 'block'
        linha3UnVd.style.display = 'block'

        secModalGp.append(
            btnNovoGp, 
            linha1Gp, 
            btnCancelarGp, 
            linha2Gp, 
            btnSalvarGp, 
            linha3Gp,  
            btnExcluirGp, 
        )

        secModalUnVd.append(
            btnNovaUnVd, 
            linha1UnVd, 
            btnCancelarUnVd, 
            linha2UnVd, 
            btnSalvarUnVd, 
            linha3UnVd,  
            btnExcluirUnVd, 
        )
    }
}
responsividadeMenu()
addEventListener("resize", responsividadeMenu)