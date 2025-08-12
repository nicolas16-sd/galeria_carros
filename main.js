'use strict'

const imagens = [
    {
        nome: 'Audi TT',
        url: './IMG/audi tt.jpg'
    },

    {
        nome: 'Camaro',
        url: './IMG/camaro amarelo.jpg'
    },

    {
        nome: 'Gol G4',
        url: './IMG/gol g4.jpg'
    },

    {
        nome: 'Golf R',
        url: './IMG/golf r.webp'
    },

    {
        nome: 'Koenigsegg',
        url: './IMG/koenigsegg.jpg'
    },

    {
        nome: 'Huracan',
        url: './IMG/lamborghini huracan.jpg'
    },

    {
        nome: 'Evolution',
        url: './IMG/lancer evolution.jpg'
    },

    {
        nome: 'Supra MK4',
        url: './IMG/supra mk4.jpg'
    }
]

function criarImagem(srcImagem) {
    const galeria = document.getElementById('galeria')
    const div = document.createElement('div')
    const imagem = document.createElement('img')
    imagem.src = srcImagem.url
    galeria.appendChild(div)
    imagem.style.marginBottom = '0px'
    imagem.style.marginLeft = '0'
    imagem.style.backgroundColor = 'black'
    imagem.style.color = 'white'
    imagem.style.content = 'ahhhhhhh'
    div.appendChild(imagem)
}

function carregarImagem() {
    const galeria = document.getElementById('galeria')

    // let i = 0
    // while (i < imagens.length) {
    //     const imagem = document.createElement('img')
    //     imagem.src = imagens[i]

    //     galeria.appendChild(imagem)
    //     i++
    // }

    imagens.forEach(criarImagem)
}

carregarImagem()