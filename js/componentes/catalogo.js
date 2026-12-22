import { filtrarVehiculos, paginar } from '../logica/catalogo-filtros.js';

const POR_PAGINA = 4;

function leerVehiculos() {
    return [...document.querySelectorAll('[data-vehiculo]')].map((articulo) => ({
        id: articulo.dataset.vehiculoId,
        marca: articulo.dataset.marca,
        modelo: articulo.dataset.modelo,
        anio: articulo.dataset.anio,
        precio: Number(articulo.dataset.precio),
        kilometraje: articulo.dataset.kilometraje,
        caracteristicas: articulo.dataset.caracteristicas,
        estado: articulo.dataset.estado || '',
        imagen: articulo.querySelector('img')?.getAttribute('src') || '',
        alt: articulo.querySelector('img')?.getAttribute('alt') || articulo.dataset.modelo,
        elemento: articulo
    }));
}

function leerCriterios() {
    const marcas = [...document.querySelectorAll('[data-filtro-marca]:checked')].map((input) => input.value);
    return {
        marcas,
        anio: document.querySelector('[data-filtro-anio]')?.value || '',
        precioMin: document.querySelector('[data-filtro-precio-min]')?.value || '',
        precioMax: document.querySelector('[data-filtro-precio-max]')?.value || '',
        busqueda: document.querySelector('[data-busqueda-catalogo]')?.value || ''
    };
}

function abrirModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('[data-cerrar-modal]')?.focus();
}

function cerrarModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
}

export function inicializarCatalogo() {
    const grilla = document.querySelector('[data-grilla-catalogo]');
    if (!grilla) {
        return;
    }

    const vehiculos = leerVehiculos();
    const vacio = document.querySelector('[data-catalogo-vacio]');
    const paginacion = document.querySelector('[data-paginacion]');
    const modalDetalle = document.querySelector('[data-modal-detalle]');
    const modalGaleria = document.querySelector('[data-modal-galeria]');
    let paginaActual = 1;

    function renderPaginacion(paginas, pagina) {
        if (!paginacion) {
            return;
        }
        paginacion.innerHTML = '';

        const crearBoton = (etiqueta, destino, deshabilitado, activo = false) => {
            const boton = document.createElement('button');
            boton.type = 'button';
            const esNav = etiqueta === 'Anterior' || etiqueta === 'Siguiente';
            boton.className = `${esNav ? 'boton-pagina-nav h-10' : 'w-10 h-10'} flex items-center justify-center border rounded font-body-md ${activo ? 'pagina-activa border-brand-red-text bg-surface-container-high' : 'border-outline-variant text-on-surface-variant hover:border-brand-red-text hover:text-brand-red-text'}`;
            boton.textContent = etiqueta;
            boton.disabled = deshabilitado;
            boton.setAttribute('aria-label', typeof etiqueta === 'string' && etiqueta.length > 1 ? etiqueta : `Página ${etiqueta}`);
            if (activo) {
                boton.setAttribute('aria-current', 'page');
            }
            boton.addEventListener('click', () => {
                paginaActual = destino;
                render();
            });
            return boton;
        };

        paginacion.appendChild(crearBoton('Anterior', pagina - 1, pagina <= 1));
        for (let i = 1; i <= paginas; i += 1) {
            paginacion.appendChild(crearBoton(String(i), i, false, i === pagina));
        }
        paginacion.appendChild(crearBoton('Siguiente', pagina + 1, pagina >= paginas));
    }

    function render() {
        const filtrados = filtrarVehiculos(vehiculos, leerCriterios());
        const pagina = paginar(filtrados, paginaActual, POR_PAGINA);
        paginaActual = pagina.pagina;
        const idsVisibles = new Set(pagina.items.map((item) => item.id));

        vehiculos.forEach((vehiculo) => {
            vehiculo.elemento.hidden = !idsVisibles.has(vehiculo.id);
        });

        if (vacio) {
            vacio.hidden = filtrados.length > 0;
        }

        renderPaginacion(pagina.paginas, pagina.pagina);
        if (paginacion) {
            paginacion.hidden = filtrados.length === 0;
        }
    }

    document.querySelector('[data-formulario-filtros]')?.addEventListener('submit', (evento) => {
        evento.preventDefault();
        paginaActual = 1;
        render();
    });

    document.querySelector('[data-aplicar-filtros]')?.addEventListener('click', () => {
        paginaActual = 1;
        render();
    });

    document.querySelector('[data-limpiar-filtros]')?.addEventListener('click', () => {
        document.querySelectorAll('[data-filtro-marca]').forEach((input) => {
            input.checked = false;
        });
        const anio = document.querySelector('[data-filtro-anio]');
        const precioMin = document.querySelector('[data-filtro-precio-min]');
        const precioMax = document.querySelector('[data-filtro-precio-max]');
        const busqueda = document.querySelector('[data-busqueda-catalogo]');
        if (anio) anio.value = '';
        if (precioMin) precioMin.value = '';
        if (precioMax) precioMax.value = '';
        if (busqueda) busqueda.value = '';
        paginaActual = 1;
        render();
    });

    document.querySelectorAll('[data-filtro-marca], [data-filtro-anio], [data-filtro-precio-min], [data-filtro-precio-max], [data-busqueda-catalogo]').forEach((campo) => {
        campo.addEventListener('input', () => {
            paginaActual = 1;
            render();
        });
        campo.addEventListener('change', () => {
            paginaActual = 1;
            render();
        });
    });

    grilla.querySelectorAll('[data-ver-detalles]').forEach((boton) => {
        boton.addEventListener('click', () => {
            const articulo = boton.closest('[data-vehiculo]');
            if (!articulo || !modalDetalle) {
                return;
            }
            modalDetalle.querySelector('[data-detalle-titulo]').textContent = articulo.dataset.modelo;
            modalDetalle.querySelector('[data-detalle-imagen]').src = articulo.querySelector('img')?.src || '';
            modalDetalle.querySelector('[data-detalle-imagen]').alt = articulo.querySelector('img')?.alt || articulo.dataset.modelo;
            modalDetalle.querySelector('[data-detalle-texto]').textContent =
                `${articulo.dataset.marca} · ${articulo.dataset.anio} · ${articulo.dataset.kilometraje} · $${Number(articulo.dataset.precio).toLocaleString('es-MX')}. ${articulo.dataset.caracteristicas}`;
            abrirModal(modalDetalle);
        });
    });

    document.querySelector('[data-abrir-galeria]')?.addEventListener('click', () => {
        if (!modalGaleria) {
            return;
        }
        const contenedor = modalGaleria.querySelector('[data-galeria-contenido]');
        contenedor.innerHTML = '';
        vehiculos.forEach((vehiculo) => {
            const figura = document.createElement('figure');
            const imagen = document.createElement('img');
            imagen.src = vehiculo.imagen;
            imagen.alt = vehiculo.alt;
            imagen.loading = 'lazy';
            imagen.className = 'w-full h-32 object-cover';
            const leyenda = document.createElement('figcaption');
            leyenda.className = 'text-sm mt-2';
            leyenda.textContent = vehiculo.modelo;
            figura.append(imagen, leyenda);
            contenedor.appendChild(figura);
        });
        abrirModal(modalGaleria);
    });

    document.querySelectorAll('[data-modal]').forEach((modal) => {
        modal.addEventListener('click', (evento) => {
            if (evento.target === modal || evento.target.closest('[data-cerrar-modal]')) {
                cerrarModal(modal);
            }
        });
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Escape') {
            return;
        }
        document.querySelectorAll('[data-modal]').forEach((modal) => {
            if (!modal.hidden) {
                cerrarModal(modal);
            }
        });
    });

    render();
}
