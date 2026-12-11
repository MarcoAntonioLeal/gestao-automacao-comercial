/* Media Querie */
//Para os botões do menu
const secMenu = document.querySelector('#sec-menu')
const buscaElemento = document.querySelector('.busca-elemento') || ''

const liToggle1 = document.querySelector('#liToggle1')
const liToggle2 = document.querySelector('#liToggle2')
const liToggle3 = document.querySelector('#liToggle3')
const liToggle4 = document.querySelector('#liToggle4')
const liToggle5 = document.querySelector('#liToggle5')

const liLinha1 = document.querySelector('#liLinha1')
const liLinha2 = document.querySelector('#liLinha2')
const liLinha4 = document.querySelector('#liLinha4') || ''

const btnToggle1 = document.querySelector('#btnToggle1')
const imgToggle1 = document.querySelector('#imgToggle1')
const textToggle1 = document.querySelector('#textToggle1') || ''

const btnToggle2 = document.querySelector('.btnToggle2') 
const imgToggle2 = document.querySelector('#imgToggle2')
const textToggle2 = document.querySelector('#textToggle2') || ''

const btnToggle3 = document.querySelector('#btnToggle3')
const imgToggle3 = document.querySelector('#imgToggle3')
const textToggle3 = document.querySelector('#textToggle3') || ''

const btnToggle4 = document.querySelector('#btnToggle4')
const imgToggle4 = document.querySelector('#imgToggle4')
const textToggle4 = document.querySelector('#textToggle4') || ''

const btnToggle5 = document.querySelector('#btnToggle5') || ''
const imgToggle5 = document.querySelector('#imgToggle5') || ''

const linha1 = document.querySelector('#linha1')
const linha2 = document.querySelector('#linha2')
const linha3 = document.querySelector('#linha3')
const linha4 = document.querySelector('#linha4')

function responsividadeMenu() {
    const queryHtml = matchMedia("(max-width: 750px)")

    if (queryHtml.matches) {

        imgToggle1.classList.remove('icon-l')
        imgToggle2.classList.remove('icon-l')
        imgToggle3.classList.remove('icon-l')
        imgToggle4.classList.remove('icon-l')
        imgToggle5.classList.remove('icon-l')

        imgToggle1.classList.add('icon-m')
        imgToggle2.classList.add('icon-m')
        imgToggle3.classList.add('icon-m')
        imgToggle4.classList.add('icon-m')
        imgToggle5.classList.add('icon-m')

        btnToggle1.classList.add('btn')
        btnToggle2.classList.add('btn')
        btnToggle3.classList.add('btn')
        btnToggle4.classList.add('btn')
        btnToggle5.classList.add('btn')

        textToggle1.textContent = 'Filtro'
        textToggle2.textContent = 'PDF'
        textToggle3.textContent = 'Manual'
        textToggle4.textContent = 'Inicial'

        linha3.style.display = 'none'
        
        liToggle1.append(btnToggle1)
        liLinha1.append(linha1)
        liToggle2.append(btnToggle2)
        liLinha2.append(linha2)
        liToggle3.append(btnToggle3)
        liToggle4.append(btnToggle4)
        liLinha4.append(linha4)
        liToggle5.append(btnToggle5)

    } else {

        imgToggle1.classList.remove('icon-m')
        imgToggle2.classList.remove('icon-m')
        imgToggle3.classList.remove('icon-m')
        imgToggle4.classList.remove('icon-m')
        imgToggle5.classList.remove('icon-m')

        imgToggle1.classList.add('icon-l')
        imgToggle2.classList.add('icon-l')
        imgToggle3.classList.add('icon-l')
        imgToggle4.classList.add('icon-l')
        imgToggle5.classList.add('icon-l')

        btnToggle1.classList.remove('btn')
        btnToggle2.classList.remove('btn')
        btnToggle3.classList.remove('btn')
        btnToggle4.classList.remove('btn')
        btnToggle5.classList.remove('btn')
        
        textToggle1.textContent = 'Pesquisar'
        textToggle2.textContent = 'Baixar PDF'
        textToggle3.textContent = 'Ent. Manual'
        textToggle4.textContent = 'Pg. Inicial'

        linha3.style.display = 'block'

        secMenu.append(
            btnToggle1, 
            linha1, 
            btnToggle2, 
            linha2, 
            btnToggle3, 
            linha3, 
            btnToggle4, 
            linha4, 
            btnToggle5,
            buscaElemento 
        )
    }
}
responsividadeMenu()
addEventListener("resize", responsividadeMenu)