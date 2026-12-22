import { debeCerrarPorEscape, debeCerrarPorViewport } from '../logica/menu-estado.js';

export function inicializarMenuMovil() {
    const boton = document.querySelector('[data-menu-movil-boton]');
    const panel = document.querySelector('[data-menu-movil-panel]');

    if (!boton || !panel) {
        return;
    }

    const consultaDesktop = window.matchMedia('(min-width: 768px)');

    function estaAbierto() {
        return boton.getAttribute('aria-expanded') === 'true';
    }

    function aplicarEstado(abierto) {
        panel.classList.toggle('flex', abierto);
        panel.classList.toggle('hidden', !abierto);
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    }

    function cerrar() {
        aplicarEstado(false);
    }

    aplicarEstado(false);

    boton.addEventListener('click', () => {
        aplicarEstado(!estaAbierto());
    });

    document.addEventListener('keydown', (evento) => {
        if (debeCerrarPorEscape(evento.key) && estaAbierto()) {
            cerrar();
            boton.focus();
        }
    });

    panel.querySelectorAll('a').forEach((enlace) => {
        enlace.addEventListener('click', () => {
            cerrar();
        });
    });

    const alCambiarViewport = (evento) => {
        if (debeCerrarPorViewport(evento.matches)) {
            cerrar();
        }
    };

    if (typeof consultaDesktop.addEventListener === 'function') {
        consultaDesktop.addEventListener('change', alCambiarViewport);
    } else if (typeof consultaDesktop.addListener === 'function') {
        consultaDesktop.addListener(alCambiarViewport);
    }
}
