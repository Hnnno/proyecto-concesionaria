import { inicializarRevelados } from './componentes/revelado-scroll.js';
import { inicializarMenuMovil } from './componentes/menu-movil.js';
import { inicializarFormulario } from './componentes/formulario-contacto.js';
import { inicializarFavoritos } from './componentes/favoritos.js';
import { inicializarNewsletter } from './componentes/newsletter.js';
import { inicializarCatalogo } from './componentes/catalogo.js';

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    inicializarRevelados();
    inicializarMenuMovil();
    inicializarFormulario('[data-formulario-cita]');
    inicializarFormulario('[data-formulario-contacto]');
    inicializarFavoritos();
    inicializarNewsletter();
    inicializarCatalogo();
});
