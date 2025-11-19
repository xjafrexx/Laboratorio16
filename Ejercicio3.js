let parrafo = document.getElementById('parrafo');
let boton = document.getElementById('boton');

boton.addEventListener('click', function() {
    parrafo.textContent = 'Texto cambiado';
});