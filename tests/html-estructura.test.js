import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';

const paginas = ['index.html', 'catalogo.html', 'servicios.html', 'contacto.html'];

async function leer(pagina) {
    return readFile(path.join(process.cwd(), pagina), 'utf8');
}

describe('estructura HTML de las 4 páginas', () => {
    for (const pagina of paginas) {
        it(`${pagina} no tiene href="#" muertos`, async () => {
            const html = await leer(pagina);
            assert.equal(html.includes('href="#"'), false);
        });

        it(`${pagina} no usa las URLs rotas /aida/AP1WR`, async () => {
            const html = await leer(pagina);
            assert.equal(html.includes('/aida/AP1WR'), false);
        });

        it(`${pagina} tiene main, skip link, description, Open Graph, favicon y preconnect`, async () => {
            const html = await leer(pagina);
            assert.match(html, /<main[^>]*id="contenido-principal"/);
            assert.match(html, /Saltar al contenido principal/);
            assert.match(html, /<meta name="description"/);
            assert.match(html, /property="og:title"/);
            assert.match(html, /rel="icon"[^>]*favicon\.svg/);
            assert.match(html, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
            assert.match(html, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
            assert.match(html, /<noscript>/);
        });

        it(`${pagina} da alt descriptivo a todas las imágenes`, async () => {
            const html = await leer(pagina);
            const imagenes = [...html.matchAll(/<img\b([^>]*)>/g)];
            assert.ok(imagenes.length > 0, `${pagina} debería tener imágenes`);
            for (const [, attrs] of imagenes) {
                const alt = attrs.match(/\balt="([^"]*)"/);
                assert.ok(alt, `img sin alt en ${pagina}: ${attrs}`);
                assert.ok(alt[1].trim().length > 0, `alt vacío en ${pagina}`);
            }
        });

        it(`${pagina} asocia labels a inputs y selects visibles de formulario o filtro`, async () => {
            const html = await leer(pagina);
            const campos = [...html.matchAll(/<(input|select|textarea)\b([^>]*)>/g)];
            for (const [, , attrs] of campos) {
                if (/\btype="hidden"/.test(attrs) || /\btype="checkbox"/.test(attrs)) {
                    continue;
                }
                const id = attrs.match(/\bid="([^"]+)"/);
                assert.ok(id, `campo sin id en ${pagina}: ${attrs}`);
                assert.match(html, new RegExp(`<label[^>]*for="${id[1]}"`));
            }
        });
    }

    it('index.html ya no deja el buscador como span no enfocable', async () => {
        const html = await leer('index.html');
        assert.match(html, /aria-label="Buscar en el inventario"/);
        assert.equal(/<span class="material-symbols-outlined[^"]*">search<\/span>/.test(html), false);
    });

    it('catalogo.html etiqueta filtros, búsqueda y checkboxes', async () => {
        const html = await leer('catalogo.html');
        for (const id of ['filtro-porsche', 'filtro-mclaren', 'filtro-ferrari', 'filtro-lamborghini', 'filtro-velite', 'filtro-anio', 'filtro-precio-min', 'filtro-precio-max', 'busqueda-catalogo']) {
            assert.match(html, new RegExp(`for="${id}"`));
        }
    });

    it('servicios.html no salta de h1 a h3 en la grilla de servicios', async () => {
        const html = await leer('servicios.html');
        const seccion = html.split('id="servicios"')[1].split('</section>')[0];
        assert.match(seccion, /<h2[\s>]/);
        assert.match(seccion, /<h3[\s>]/);
    });

    it('contacto.html usa tel, wa.me y mailto', async () => {
        const html = await leer('contacto.html');
        assert.match(html, /href="tel:\+525512345678"/);
        assert.match(html, /href="https:\/\/wa\.me\/525587654321"/);
        assert.match(html, /rel="noopener noreferrer"/);
        assert.match(html, /href="mailto:ventas@velocidadelite.com"/);
    });

    it('los h1 de inicio, servicios y contacto usan tipografía responsive', async () => {
        for (const pagina of ['index.html', 'servicios.html', 'contacto.html']) {
            const html = await leer(pagina);
            const h1 = html.match(/<h1\b[^>]*>/);
            assert.ok(h1, `falta h1 en ${pagina}`);
            assert.match(h1[0], /text-4xl/);
            assert.match(h1[0], /md:text-6xl/);
        }
    });
});
