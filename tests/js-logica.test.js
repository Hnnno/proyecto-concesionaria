import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarVehiculos, paginar } from '../js/logica/catalogo-filtros.js';
import {
    alternarFavorito,
    estaEnFavoritos,
    guardarFavoritos,
    leerFavoritos
} from '../js/logica/favoritos-almacen.js';
import {
    hayErrores,
    validarCorreo,
    validarFecha,
    validarFormularioCita,
    validarFormularioContacto,
    validarTelefono
} from '../js/logica/validacion.js';
import { debeCerrarPorEscape, debeCerrarPorViewport, siguienteEstadoMenu } from '../js/logica/menu-estado.js';

const inventario = [
    { marca: 'Porsche', modelo: 'Porsche 911 GT3 RS', anio: 2024, precio: 314000, caracteristicas: 'pista' },
    { marca: 'Ferrari', modelo: 'Ferrari F8 Tributo', anio: 2022, precio: 290500, caracteristicas: 'berlinetta' },
    { marca: 'V-Elite', modelo: 'V-Elite Phantom', anio: 2022, precio: 120000, caracteristicas: 'lujo ejecutivo' }
];

function crearStorage(inicial = {}) {
    const datos = { ...inicial };
    return {
        getItem(clave) {
            return Object.prototype.hasOwnProperty.call(datos, clave) ? datos[clave] : null;
        },
        setItem(clave, valor) {
            datos[clave] = String(valor);
        }
    };
}

describe('filtros del catálogo', () => {
    it('filtra por marca, año, precio y búsqueda', () => {
        assert.equal(filtrarVehiculos(inventario, { marcas: ['Porsche'] }).length, 1);
        assert.equal(filtrarVehiculos(inventario, { anio: '2022' }).length, 2);
        assert.equal(filtrarVehiculos(inventario, { precioMin: 200000, precioMax: 300000 }).length, 1);
        assert.equal(filtrarVehiculos(inventario, { busqueda: 'phantom' })[0].modelo, 'V-Elite Phantom');
        assert.equal(filtrarVehiculos(inventario, { busqueda: 'inexistente' }).length, 0);
    });

    it('pagina resultados y corrige páginas fuera de rango', () => {
        const pagina = paginar(inventario, 2, 2);
        assert.equal(pagina.items.length, 1);
        assert.equal(pagina.paginas, 2);
        assert.equal(paginar(inventario, 9, 2).pagina, 2);
    });
});

describe('favoritos con persistencia', () => {
    it('alterna, persiste y tolera JSON inválido', () => {
        const storage = crearStorage();
        let ids = leerFavoritos(storage);
        ids = alternarFavorito(ids, 'porsche-911-gt3-rs');
        assert.equal(estaEnFavoritos(ids, 'porsche-911-gt3-rs'), true);
        assert.equal(guardarFavoritos(storage, ids), true);
        assert.deepEqual(leerFavoritos(storage), ['porsche-911-gt3-rs']);

        const storageRoto = crearStorage({ 'velocidad-elite-favoritos': '{no-json' });
        assert.deepEqual(leerFavoritos(storageRoto), []);

        const storageBloqueado = {
            getItem() { throw new Error('bloqueado'); },
            setItem() { throw new Error('bloqueado'); }
        };
        assert.deepEqual(leerFavoritos(storageBloqueado), []);
        assert.equal(guardarFavoritos(storageBloqueado, ['x']), false);
    });
});

describe('validación de formularios y newsletter', () => {
    it('acepta teléfonos realistas y rechaza valores cortos', () => {
        assert.equal(validarTelefono('+52 55 1234 5678', { requerido: true }), '');
        assert.notEqual(validarTelefono('123', { requerido: true }), '');
        assert.equal(validarTelefono('', { requerido: false }), '');
    });

    it('valida correo, fecha mínima y formularios completos', () => {
        assert.equal(validarCorreo('ventas@velocidadelite.com'), '');
        assert.notEqual(validarCorreo('correo-invalido'), '');
        assert.notEqual(validarFecha('2020-01-01', '2026-12-22'), '');
        assert.equal(validarFecha('2026-12-22', '2026-12-22'), '');

        const contacto = validarFormularioContacto({
            nombre: 'Ana',
            telefono: '',
            correo: 'ana@correo.com',
            mensaje: 'Quiero agendar una prueba de manejo.'
        });
        assert.equal(hayErrores(contacto), false);

        const cita = validarFormularioCita({
            name: 'Luis',
            phone: '+52 55 0000 1111',
            'car-model': '911 GT3',
            date: '2026-12-23'
        }, '2026-12-22');
        assert.equal(hayErrores(cita), false);
    });
});

describe('menú móvil', () => {
    it('cierra con Escape y al pasar a viewport desktop', () => {
        assert.equal(siguienteEstadoMenu(false), true);
        assert.equal(debeCerrarPorEscape('Escape'), true);
        assert.equal(debeCerrarPorEscape('Enter'), false);
        assert.equal(debeCerrarPorViewport(true), true);
        assert.equal(debeCerrarPorViewport(false), false);
    });
});
