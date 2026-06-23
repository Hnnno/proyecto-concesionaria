export function inicializarMenuMovil() {
    const boton = document.querySelector('[data-menu-movil-boton]');
    const panel = document.querySelector('[data-menu-movil-panel]');

    if (!boton || !panel) {
        return;
    }

    boton.addEventListener('click', () => {
        const abierto = panel.classList.toggle('flex');
        panel.classList.toggle('hidden', !abierto);
        boton.setAttribute('aria-expanded', String(abierto));
    });
}
