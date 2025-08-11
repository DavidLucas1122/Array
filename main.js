'use strict'
function criarImagem (urlImagem){
    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = urlImagem

    galeria.appendChild(img)
}


function carregarImagens(){
    const imagens = [
        {
            nome: 'Alakazam',
            url: './img/alakazam.jpg'
        },
        {
            nome: 'Archen',
            url: './img/archen.jpg'
        },
        {
            nome: 'Garchomp',
            url: './img/garchomp.jpg'
        },
        {
            nome: 'Gliscor',
            url: './img/gliscor.jpg'
        },
        {
            nome: 'Gyarados',
            url: './img/gyarados.jpg'
        },
        {
            nome: 'Lucario',
            url: './img/lucario.jpg'
        },
        {
            nome: 'Mimikyu',
            url: './img/mimikyu.jpg'
        },
        {
            nome: 'Rayquaza',
            url: './img/rayquaza.jpg'
        }
    ]


    imagens.forEach(criarImagem)

}

carregarImagens()