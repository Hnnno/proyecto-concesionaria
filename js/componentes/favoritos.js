import {
    alternarFavorito,
    estaEnFavoritos,
    guardarFavoritos,
    leerFavoritos
} from '../logica/favoritos-almacen.js';

function obtenerAlmacen() {
    try {
        return window.localStorage;
    } catch {
        return {
            getItem() { return null; },
            setItem() { throw new Error('localStorage no disponible'); }
        };
    }
}

function actualizarBoton(boton, activo) {
    boton.classList.toggle('favorito-activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
    boton.setAttribute('aria-label', activo ? 'Quitar de favoritos' : 'Agregar a favoritos');
}

export function inicializarFavoritos(storage = obtenerAlmacen()) {
    const botones = document.querySelectorAll('[data-favorito]');
    let favoritos = leerFavoritos(storage);

    botones.forEach((boton) => {
        const id = boton.getAttribute('data-favorito-id') || boton.closest('[data-vehiculo-id]')?.getAttribute('data-vehiculo-id');
        if (!id) {
            return;
        }

        actualizarBoton(boton, estaEnFavoritos(favoritos, id));

        boton.addEventListener('click', () => {
            favoritos = alternarFavorito(favoritos, id);
            guardarFavoritos(storage, favoritos);
            actualizarBoton(boton, estaEnFavoritos(favoritos, id));
        });
    });
}
