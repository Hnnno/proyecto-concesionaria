export const PATRON_TELEFONO = /^[+]?[\d\s().-]{8,20}$/;
export const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function fechaHoyISO(fecha = new Date()) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
}

export function validarTelefono(valor, { requerido = false } = {}) {
    const texto = String(valor ?? '').trim();
    if (!texto) {
        return requerido ? 'Ingresá un teléfono de contacto.' : '';
    }
    if (!PATRON_TELEFONO.test(texto) || texto.replace(/\D/g, '').length < 8) {
        return 'Ingresá un teléfono válido, por ejemplo +52 55 1234 5678.';
    }
    return '';
}

export function validarCorreo(valor, { requerido = true } = {}) {
    const texto = String(valor ?? '').trim();
    if (!texto) {
        return requerido ? 'Ingresá un correo electrónico.' : '';
    }
    if (!PATRON_CORREO.test(texto)) {
        return 'Ingresá un correo electrónico válido.';
    }
    return '';
}

export function validarTexto(valor, etiqueta, { minimo = 2 } = {}) {
    const texto = String(valor ?? '').trim();
    if (!texto) {
        return `Completá el campo ${etiqueta}.`;
    }
    if (texto.length < minimo) {
        return `${etiqueta} debe tener al menos ${minimo} caracteres.`;
    }
    return '';
}

export function validarFecha(valor, hoy = fechaHoyISO()) {
    const texto = String(valor ?? '').trim();
    if (!texto) {
        return 'Elegí una fecha preferida.';
    }
    if (texto < hoy) {
        return 'La fecha no puede ser anterior a hoy.';
    }
    return '';
}

export function validarFormularioContacto(datos) {
    const errores = {};
    const nombre = validarTexto(datos.nombre, 'nombre');
    const telefono = validarTelefono(datos.telefono, { requerido: false });
    const correo = validarCorreo(datos.correo);
    const mensaje = validarTexto(datos.mensaje, 'mensaje', { minimo: 10 });

    if (nombre) errores.nombre = nombre;
    if (telefono) errores.telefono = telefono;
    if (correo) errores.correo = correo;
    if (mensaje) errores.mensaje = mensaje;
    return errores;
}

export function validarFormularioCita(datos, hoy = fechaHoyISO()) {
    const errores = {};
    const nombre = validarTexto(datos.name ?? datos.nombre, 'nombre');
    const telefono = validarTelefono(datos.phone ?? datos.telefono, { requerido: true });
    const modelo = validarTexto(datos['car-model'] ?? datos.modelo, 'modelo');
    const fecha = validarFecha(datos.date ?? datos.fecha, hoy);

    if (nombre) errores.name = nombre;
    if (telefono) errores.phone = telefono;
    if (modelo) errores['car-model'] = modelo;
    if (fecha) errores.date = fecha;
    return errores;
}

export function hayErrores(errores) {
    return Object.keys(errores).length > 0;
}

export const MENSAJE_DEMO_CONTACTO =
    'Solicitud simulada: este sitio es una demostración y no envía datos a un servidor. En un entorno real, un asesor respondería a la brevedad.';

export const MENSAJE_DEMO_CITA =
    'Cita simulada: este sitio es una demostración y no reserva horarios reales. En un entorno de producción, un asesor confirmaría la solicitud.';

export const MENSAJE_DEMO_NEWSLETTER =
    'Suscripción simulada: este sitio es una demostración y no registra correos en un servidor.';
