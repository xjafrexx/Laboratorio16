let boton = document.getElementById('boton');
let body = document.body;

boton.addEventListener('click', function() {
    body.classList.toggle('oscuro');
});