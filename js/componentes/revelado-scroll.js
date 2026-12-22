export function inicializarRevelados() {
    document.documentElement.classList.add('js');

    const elementos = document.querySelectorAll('.animar-entrada');

    if (elementos.length === 0) {
        return;
    }

    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducirMovimiento || typeof IntersectionObserver === 'undefined') {
        elementos.forEach((elemento) => elemento.classList.add('activo'));
        return;
    }

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('activo');
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elementos.forEach((elemento) => observador.observe(elemento));
}
