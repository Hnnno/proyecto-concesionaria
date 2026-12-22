import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const raiz = process.cwd();
const paginas = ['index.html', 'catalogo.html', 'servicios.html', 'contacto.html'];
const errores = [];

async function existe(ruta) {
    try {
        await access(ruta);
        return true;
    } catch {
        return false;
    }
}

for (const pagina of paginas) {
    const html = await readFile(path.join(raiz, pagina), 'utf8');
    const locales = [...html.matchAll(/(?:src|href)=["'](img\/[^"']+)["']/g)].map((m) => m[1]);
    const fondos = [...html.matchAll(/url\(['"]?(img\/[^"')]+)['"]?\)/g)].map((m) => m[1]);

    for (const relativa of [...locales, ...fondos]) {
        if (!(await existe(path.join(raiz, relativa)))) {
            errores.push(`${pagina}: falta el archivo local ${relativa}`);
        }
    }

    const remotas = [...html.matchAll(/https:\/\/lh3\.googleusercontent\.com\/[^"'\\\s)]+/g)].map((m) => m[0]);
    for (const url of remotas) {
        if (url.includes('/aida/AP1WR')) {
            errores.push(`${pagina}: URL rota conocida ${url.slice(0, 80)}`);
            continue;
        }
        try {
            const respuesta = await fetch(url, { method: 'HEAD' });
            if (!respuesta.ok) {
                errores.push(`${pagina}: ${respuesta.status} ${url.slice(0, 90)}`);
            }
        } catch (error) {
            errores.push(`${pagina}: no se pudo verificar ${url.slice(0, 90)} (${error.message})`);
        }
    }
}

const archivosImg = await readdir(path.join(raiz, 'img'));
if (!archivosImg.includes('favicon.svg')) {
    errores.push('Falta img/favicon.svg');
}

if (errores.length > 0) {
    console.error(errores.join('\n'));
    process.exit(1);
}

console.log('Todas las imágenes locales existen y las URLs remotas respondieron correctamente.');
