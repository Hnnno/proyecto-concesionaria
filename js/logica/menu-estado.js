export function siguienteEstadoMenu(abierto) {
    return !abierto;
}

export function debeCerrarPorEscape(tecla) {
    return tecla === 'Escape';
}

export function debeCerrarPorViewport(esDesktop) {
    return Boolean(esDesktop);
}
