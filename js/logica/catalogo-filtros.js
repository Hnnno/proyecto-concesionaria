export function normalizarTexto(valor) {
    return String(valor ?? '')
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim();
}

export function filtrarVehiculos(vehiculos, criterios = {}) {
    const marcas = (criterios.marcas ?? []).map(normalizarTexto).filter(Boolean);
    const anio = criterios.anio ? String(criterios.anio) : '';
    const precioMin = criterios.precioMin === '' || criterios.precioMin == null
        ? null
        : Number(criterios.precioMin);
    const precioMax = criterios.precioMax === '' || criterios.precioMax == null
        ? null
        : Number(criterios.precioMax);
    const busqueda = normalizarTexto(criterios.busqueda);

    return vehiculos.filter((vehiculo) => {
        if (marcas.length > 0 && !marcas.includes(normalizarTexto(vehiculo.marca))) {
            return false;
        }
        if (anio && String(vehiculo.anio) !== anio) {
            return false;
        }
        if (precioMin != null && !Number.isNaN(precioMin) && Number(vehiculo.precio) < precioMin) {
            return false;
        }
        if (precioMax != null && !Number.isNaN(precioMax) && Number(vehiculo.precio) > precioMax) {
            return false;
        }
        if (busqueda) {
            const haystack = normalizarTexto([
                vehiculo.marca,
                vehiculo.modelo,
                vehiculo.anio,
                vehiculo.caracteristicas,
                vehiculo.estado
            ].join(' '));
            if (!haystack.includes(busqueda)) {
                return false;
            }
        }
        return true;
    });
}

export function paginar(lista, pagina, porPagina) {
    const total = lista.length;
    const paginas = Math.max(1, Math.ceil(total / porPagina) || 1);
    const paginaSegura = Math.min(Math.max(1, pagina), paginas);
    const inicio = (paginaSegura - 1) * porPagina;
    return {
        items: lista.slice(inicio, inicio + porPagina),
        pagina: paginaSegura,
        paginas,
        total
    };
}
