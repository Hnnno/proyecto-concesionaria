export const CLAVE_FAVORITOS = 'velocidad-elite-favoritos';

export function leerFavoritos(storage) {
    try {
        const crudo = storage.getItem(CLAVE_FAVORITOS);
        if (!crudo) {
            return [];
        }
        const datos = JSON.parse(crudo);
        return Array.isArray(datos) ? datos.filter((id) => typeof id === 'string') : [];
    } catch {
        return [];
    }
}

export function guardarFavoritos(storage, ids) {
    try {
        storage.setItem(CLAVE_FAVORITOS, JSON.stringify(ids));
        return true;
    } catch {
        return false;
    }
}

export function alternarFavorito(ids, id) {
    const conjunto = new Set(ids);
    if (conjunto.has(id)) {
        conjunto.delete(id);
    } else {
        conjunto.add(id);
    }
    return [...conjunto];
}

export function estaEnFavoritos(ids, id) {
    return ids.includes(id);
}
