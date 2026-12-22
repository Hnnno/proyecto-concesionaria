# Velocidad Elite

Sitio web estático de cuatro páginas para una showroom automotriz de lujo (concepto demo, sin backend). Está construido con HTML, CSS propio y Tailwind CSS vía CDN. La configuración, los estilos y la lógica de interacción viven en archivos separados.

## Estructura del proyecto

```
proyecto-concesionaria/
├── index.html                 página de inicio
├── catalogo.html              inventario con filtros, búsqueda, galería y paginación
├── servicios.html             servicios postventa y agenda de citas
├── contacto.html              datos de contacto, formulario y avisos legales
├── img/                       imágenes locales, favicon y reemplazos de URLs rotas
├── css/
│   ├── base.css               reset mínimo, skip link, contraste y reduced motion
│   ├── componentes/
│   │   ├── hero.css
│   │   ├── navegacion.css
│   │   ├── botones.css
│   │   ├── tarjetas.css
│   │   ├── formularios.css
│   │   └── animaciones.css    revelado progresivo solo cuando hay JS
│   └── paginas/
│       └── catalogo.css
├── js/
│   ├── config/configuracion-tailwind.js
│   ├── logica/                funciones puras de filtros, validación y favoritos
│   ├── componentes/
│   │   ├── revelado-scroll.js
│   │   ├── menu-movil.js
│   │   ├── formulario-contacto.js
│   │   ├── newsletter.js
│   │   ├── favoritos.js
│   │   └── catalogo.js
│   └── principal.js
├── tests/                     pruebas con node --test
├── scripts/verificar-imagenes.js
└── .github/workflows/ci.yml
```

## Funcionalidades

- Navegación unificada entre las cuatro páginas, menú móvil con cierre por Escape, enlaces internos y viewport desktop.
- Inventario con filtros por marca, año y precio, buscador, paginación, estado vacío, vista rápida y galería.
- Favoritos persistidos en `localStorage`, con `aria-pressed` y `aria-label` actualizados.
- Formularios de contacto, cita y newsletter con validación accesible. Las confirmaciones aclaran que el envío es simulado.
- Contenido visible aunque no se ejecuten los módulos ES (`file://` o sin JavaScript).
- Imágenes locales para los recursos que devolvían 403 y `alt` descriptivo en todas las etiquetas `<img>`.

## Cómo verlo localmente

Los módulos ES necesitan un servidor HTTP. Por ejemplo:

```bash
python3 -m http.server 8000
```

Después abrí `http://localhost:8000`.

## Tests

```bash
node --test tests/*.test.js
npm run check:imagenes
```

El workflow de GitHub Actions ejecuta ambos chequeos en cada push y pull request.

## Notas

- No hay backend: las citas, los mensajes y el newsletter no se envían a ningún servidor.
- Algunas fotos del inventario siguen usando URLs públicas de `googleusercontent.com` que responden 200. Las cuatro URLs `/aida/AP1WR...` que devolvían 403 se reemplazaron por archivos en `img/`.
