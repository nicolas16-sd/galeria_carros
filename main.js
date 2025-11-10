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

function criarImagem(carro) {
    const galeria = document.getElementById('galeria')

    const container = document.createElement('div')
    container.classList.add('item-galeria')

    const imagem = document.createElement('img')
    imagem.src = carro.url
    imagem.alt = carro.nome

    const legenda = document.createElement('div')
    legenda.classList.add('legenda')
    legenda.textContent = carro.nome

    container.appendChild(imagem)
    container.appendChild(legenda)
    galeria.appendChild(container)
}


function carregarImagem() {
    const galeria = document.getElementById('galeria')

    imagens.forEach(criarImagem)
}

carregarImagem()