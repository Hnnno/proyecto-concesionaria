import {
    MENSAJE_DEMO_CITA,
    MENSAJE_DEMO_CONTACTO,
    fechaHoyISO,
    hayErrores,
    validarFormularioCita,
    validarFormularioContacto
} from '../logica/validacion.js';

function asegurarRegionEstado(formulario) {
    let mensaje = formulario.querySelector('[data-mensaje-confirmacion]');
    if (!mensaje) {
        mensaje = document.createElement('p');
        mensaje.dataset.mensajeConfirmacion = '';
        mensaje.className = 'mensaje-confirmacion';
        mensaje.setAttribute('role', 'status');
        mensaje.setAttribute('aria-live', 'polite');
        formulario.appendChild(mensaje);
    } else {
        mensaje.setAttribute('role', 'status');
        mensaje.setAttribute('aria-live', 'polite');
    }
    return mensaje;
}

function limpiarErrores(formulario) {
    formulario.querySelectorAll('[data-error-campo]').forEach((nodo) => nodo.remove());
    formulario.querySelectorAll('[aria-invalid="true"]').forEach((campo) => {
        campo.removeAttribute('aria-invalid');
        campo.classList.remove('campo-invalido');
        const descrito = campo.getAttribute('aria-describedby');
        if (descrito && descrito.endsWith('-error')) {
            campo.removeAttribute('aria-describedby');
        }
    });
}

function mostrarErrores(formulario, errores) {
    limpiarErrores(formulario);
    let primero = null;

    Object.entries(errores).forEach(([nombre, texto]) => {
        const campo = formulario.querySelector(`[name="${nombre}"]`);
        if (!campo) {
            return;
        }
        const idError = `${campo.id || nombre}-error`;
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-describedby', idError);
        campo.classList.add('campo-invalido');

        const error = document.createElement('p');
        error.id = idError;
        error.dataset.errorCampo = nombre;
        error.className = 'mensaje-error';
        error.textContent = texto;
        campo.insertAdjacentElement('afterend', error);

        if (!primero) {
            primero = campo;
        }
    });

    if (primero) {
        primero.focus();
    }
}

function leerDatos(formulario) {
    const datos = {};
    new FormData(formulario).forEach((valor, clave) => {
        datos[clave] = valor;
    });
    return datos;
}

function fijarMinimoFecha(formulario) {
    const campoFecha = formulario.querySelector('input[type="date"]');
    if (campoFecha) {
        campoFecha.min = fechaHoyISO();
    }
}

export function inicializarFormulario(selector) {
    const formulario = document.querySelector(selector);

    if (!formulario) {
        return;
    }

    formulario.setAttribute('novalidate', '');
    fijarMinimoFecha(formulario);
    const region = asegurarRegionEstado(formulario);
    const esCita = formulario.hasAttribute('data-formulario-cita');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const datos = leerDatos(formulario);
        const errores = esCita ? validarFormularioCita(datos) : validarFormularioContacto(datos);

        if (hayErrores(errores)) {
            region.dataset.estado = 'error';
            region.textContent = 'Revisá los campos marcados antes de continuar.';
            mostrarErrores(formulario, errores);
            return;
        }

        limpiarErrores(formulario);
        region.dataset.estado = 'ok';
        region.textContent = esCita ? MENSAJE_DEMO_CITA : MENSAJE_DEMO_CONTACTO;
        formulario.reset();
        fijarMinimoFecha(formulario);
    });
}
