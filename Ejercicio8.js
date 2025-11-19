let miFormulario = document.getElementById('miFormulario');
let nombre = document.getElementById('nombre');
let correo = document.getElementById('correo');
let mensajeNombre = document.getElementById('mensajeNombre');
let mensajeCorreo = document.getElementById('mensajeCorreo');

miFormulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    mensajeNombre.innerHTML = '';
    mensajeCorreo.innerHTML = '';
    
    let error = false;
    
    if (nombre.value == '') {
        let mensaje = document.createElement('span');
        mensaje.textContent = 'Por favor ingresa tu nombre';
        mensaje.className = 'error';
        mensajeNombre.appendChild(mensaje);
        error = true;
    }
    
    if (correo.value == '') {
        let mensaje = document.createElement('span');
        mensaje.textContent = 'Por favor ingresa tu correo';
        mensaje.className = 'error';
        mensajeCorreo.appendChild(mensaje);
        error = true;
    }
    
    if (error == false) {
        alert('Formulario enviado');
    }
});