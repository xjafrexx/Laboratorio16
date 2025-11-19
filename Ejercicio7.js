let input = document.getElementById('input');
let btnAgregar = document.getElementById('btnAgregar');
let btnBorrar = document.getElementById('btnBorrar');
let miLista = document.getElementById('miLista');

btnAgregar.addEventListener('click', function() {
    let item = document.createElement('li');
    item.textContent = input.value;
    miLista.appendChild(item);
    input.value = '';
});

btnBorrar.addEventListener('click', function() {
    let ultimo = miLista.lastElementChild;
    if (ultimo) {
        miLista.removeChild(ultimo);
    }
});