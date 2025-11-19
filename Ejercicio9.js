let foto = document.getElementById('foto');
let imagenes = document.querySelectorAll('.chica');

for (let i = 0; i < imagenes.length; i++) {
    imagenes[i].addEventListener('click', function() {
        foto.src = imagenes[i].src;
    });
}