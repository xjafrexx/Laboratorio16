let numero = document.getElementById('numero');
let mas = document.getElementById('mas');
let menos = document.getElementById('menos');
let aviso = document.getElementById('aviso');

let cuenta = 0;

mas.addEventListener('click', function() {
    cuenta++;
    numero.textContent = cuenta;
    aviso.textContent = '';
});

menos.addEventListener('click', function() {
    if (cuenta > 0) {
        cuenta--;
        numero.textContent = cuenta;
        aviso.textContent = '';
    }else {
        aviso.textContent = 'No puede ser menos de 0';
    }
});