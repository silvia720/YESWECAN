const Feliz = document.getElementById('Feliz')
const Triste = document.getElementById('Triste')
const Enfadado = document.getElementById('Enfadado')
const Relajado = document.getElementById('Relajado')
const naranja = document.getElementById('naranja')
const paleta = document.getElementById('paleta')
const ocultar = document.getElementById('ocultar')
const mostrar = document.getElementById('mostrar')
const recargar = document.getElementById('recargar')

let texto = document.querySelector('p')
let areaTexto = document.querySelector('.texto')



Feliz.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'iamegn/cara feliz.avif'
})

Triste.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'iamegn/cara triste.avif'
})

Enfadado.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'iamegn/cara enfadado.jpg'
})

Relajado.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'iamegn/cara triste.avif'
})


Amarillo.addEventListener('click', () => {
    areaTexto.style.background = 'Yellow';
})

paleta.addEventListener('click', () => {
    areaTexto.style.background = 'var(--turquesa)';
})

ocultar.addEventListener('click', ()=>{
    // areaTexto.style.display = 'none'
    areaTexto.style.visibility = 'hidden'
})

mostrar.addEventListener('click', ()=>{
    // areaTexto.style.display = 'block'
     areaTexto.style.visibility = 'visible'
})

recargar.addEventListener('click', () => {
    location.reload()
})


