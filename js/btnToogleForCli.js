/* Media Querie */
//Para os botões do menu
const secMenu = document.querySelector('#sec-menu')
const buscaElemento = document.querySelector('.busca-elemento')

const liBtnNovo = document.querySelector('#liBtnNovo')
const liBtnPesquisar = document.querySelector('#liBtnPesquisar')
const liBtnPDF = document.querySelector('#liBtnPDF')
const liPagInicial = document.querySelector('#liPagInicial')

const liLinha1 = document.querySelector('#liLinha1')
const liLinha2 = document.querySelector('#liLinha2')
const liLinha4 = document.querySelector('#liLinha4')

const btnNovo = document.querySelector('#btnNovo')
const imgNovo = document.querySelector('#imgNovo')

const btnPesquisar = document.querySelector('.btnPesquisar')
const imgPesquisar = document.querySelector('#imgPesquisar')
const textPesquisar = document.querySelector('#textPesquisar')

const btnPDF = document.querySelector('#btnPDF')
const imgPDF = document.querySelector('#imgPDF')
const textPDF = document.querySelector('#textPDF')

const pagInicial = document.querySelector('#pagInicial')
const imgPagInicial = document.querySelector('#imgPagInicial')
const textPagInicial = document.querySelector('#textPagInicial')

const linha1 = document.querySelector('#linha1')
const linha2 = document.querySelector('#linha2')
const linha3 = document.querySelector('#linha3')
const linha4 = document.querySelector('#linha4')

function responsividadeMenu() {
    const queryHtml = matchMedia("(max-width: 750px)")

    if (queryHtml.matches) {

        imgNovo.classList.remove('icon-l')
        imgPesquisar.classList.remove('icon-l')
        imgPDF.classList.remove('icon-l')
        imgPagInicial.classList.remove('icon-l')

        imgNovo.classList.add('icon-m')
        imgPesquisar.classList.add('icon-m')
        imgPDF.classList.add('icon-m')
        imgPagInicial.classList.add('icon-m')

        btnNovo.classList.add('btn')
        btnPesquisar.classList.add('btn')
        btnPDF.classList.add('btn')
        pagInicial.classList.add('btn')

        textPesquisar.textContent = 'Filtro'
        textPDF.textContent = 'PDF'
        textPagInicial.textContent = 'Inicial'

        linha3.style.display = 'none'
        
        liBtnNovo.append(btnNovo)
        liLinha1.append(linha1)
        liBtnPesquisar.append(btnPesquisar)
        liLinha2.append(linha2)
        liBtnPDF.append(btnPDF)
        liLinha4.append(linha4)
        liPagInicial.append(pagInicial)

    } else {

        imgNovo.classList.remove('icon-m')
        imgPesquisar.classList.remove('icon-m')
        imgPDF.classList.remove('icon-m')
        imgPagInicial.classList.remove('icon-m')

        imgNovo.classList.add('icon-l')
        imgPesquisar.classList.add('icon-l')
        imgPDF.classList.add('icon-l')
        imgPagInicial.classList.add('icon-l')

        btnNovo.classList.remove('btn')
        btnPesquisar.classList.remove('btn')
        btnPDF.classList.remove('btn')
        pagInicial.classList.remove('btn')
        
        textPesquisar.textContent = 'Pesquisar'
        textPDF.textContent = 'Baixar PDF'
        textPagInicial.textContent = 'Pg. Inicial'

        linha3.style.display = 'block'

        secMenu.append(
            btnNovo, 
            linha1, 
            btnPesquisar, 
            linha2, 
            btnPDF, 
            linha3, 
            linha4, 
            pagInicial, 
            buscaElemento
        )
    }
}
responsividadeMenu()
addEventListener("resize", responsividadeMenu)