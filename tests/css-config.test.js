import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('CSS y configuración visual', () => {
    it('no oculta .animar-entrada por defecto y respeta reduced motion', async () => {
        const css = await readFile('css/componentes/animaciones.css', 'utf8');
        assert.match(css, /\.animar-entrada\s*\{[^}]*opacity:\s*1/s);
        assert.match(css, /html\.js \.animar-entrada/);
        assert.match(css, /prefers-reduced-motion:\s*reduce/);
    });

    it('usa un rojo accesible y círculos reales en rounded-full', async () => {
        const base = await readFile('css/base.css', 'utf8');
        const config = await readFile('js/config/configuracion-tailwind.js', 'utf8');
        assert.match(base, /#FF4D6A/);
        assert.match(base, /scroll-behavior:\s*auto/);
        assert.match(config, /full:\s*"9999px"/);
        assert.match(config, /brand-red-text/);
        assert.match(config, /clamp\(/);
    });
});
