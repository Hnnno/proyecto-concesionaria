import { MENSAJE_DEMO_NEWSLETTER, validarCorreo } from '../logica/validacion.js';

export function inicializarNewsletter() {
    const formulario = document.querySelector('[data-formulario-newsletter]');
    if (!formulario) {
        return;
    }

    formulario.setAttribute('novalidate', '');

    let mensaje = formulario.querySelector('[data-mensaje-newsletter]');
    if (!mensaje) {
        mensaje = document.createElement('p');
        mensaje.dataset.mensajeNewsletter = '';
        mensaje.className = 'mensaje-confirmacion';
        mensaje.setAttribute('role', 'status');
        mensaje.setAttribute('aria-live', 'polite');
        formulario.appendChild(mensaje);
    }

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const campo = formulario.querySelector('input[type="email"]');
        const error = validarCorreo(campo?.value ?? '');

        if (error) {
            campo?.setAttribute('aria-invalid', 'true');
            mensaje.dataset.estado = 'error';
            mensaje.textContent = error;
            campo?.focus();
            return;
        }

        campo?.removeAttribute('aria-invalid');
        mensaje.dataset.estado = 'ok';
        mensaje.textContent = MENSAJE_DEMO_NEWSLETTER;
        formulario.reset();
    });
}
