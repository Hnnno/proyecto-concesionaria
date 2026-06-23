export function inicializarFavoritos() {
    const botones = document.querySelectorAll('[data-favorito]');

    botones.forEach((boton) => {
        boton.addEventListener('click', () => {
            const activo = boton.classList.toggle('favorito-activo');
            boton.setAttribute('aria-pressed', String(activo));
        });
    });
}
