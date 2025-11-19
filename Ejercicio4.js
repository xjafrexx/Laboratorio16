let parrafo = document.getElementById('parrafo');
let boton = document.getElementById('boton');
let esOriginal = true;

boton.addEventListener('click', function() {
    if (esOriginal) {
        parrafo.textContent = 'Texto cambiado';
    } else {
        parrafo.textContent = 'Texto original';
    }
    esOriginal = !esOriginal;
});