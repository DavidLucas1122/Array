'use strict'
function criarImagem (Imagem){
    const galeria = document.getElementById('galeria')
    
    const img = document.createElement('img')
    const nome = document.createElement('p')

    img.src = Imagem.url
    img.alt = Imagem.nome
    nome.textContent = Imagem.nome
    nome.classList.add("p")


    galeria.appendChild(img)
    galeria.appendChild(nome)

    
    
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