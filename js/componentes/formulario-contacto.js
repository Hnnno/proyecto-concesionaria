export function inicializarFormulario(selector) {
    const formulario = document.querySelector(selector);

    if (!formulario) {
        return;
    }

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const camposInvalidos = formulario.querySelectorAll(':invalid');
        if (camposInvalidos.length > 0) {
            camposInvalidos[0].focus();
            return;
        }

        mostrarMensajeConfirmacion(formulario);
    });
}

function mostrarMensajeConfirmacion(formulario) {
    let mensaje = formulario.querySelector('[data-mensaje-confirmacion]');

    if (!mensaje) {
        mensaje = document.createElement('p');
        mensaje.dataset.mensajeConfirmacion = '';
        mensaje.className = 'mensaje-confirmacion';
        formulario.appendChild(mensaje);
    }

    mensaje.textContent = 'Mensaje enviado correctamente. Nos pondremos en contacto a la brevedad.';
    formulario.reset();
}
