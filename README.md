# Velocidad Elite

Sitio web estático de cuatro páginas para una showroom automotriz de lujo (concepto demo, sin backend). Construido con HTML semántico y Tailwind CSS vía CDN, con la configuración, los estilos personalizados y la lógica de interacción separados en archivos propios.

## Estructura del proyecto

```
velocidad-elite/
├── index.html              página de inicio
├── catalogo.html            inventario de vehículos
├── servicios.html           servicios postventa y agenda de citas
├── contacto.html            datos de contacto y formulario
├── css/
│   ├── base.css              reset mínimo, scrollbar, utilidad de ícono relleno
│   ├── componentes/
│   │   ├── hero.css          superposición y texto degradado del hero
│   │   ├── navegacion.css    estado de enlace activo en el menú
│   │   ├── botones.css       botón primario y secundario (inicio)
│   │   ├── tarjetas.css       tarjeta premium y panel de cristal (inicio)
│   │   ├── formularios.css    mensaje de confirmación de envío
│   │   └── animaciones.css    scroll reveal y retrasos escalonados
│   └── paginas/
│       └── catalogo.css       tarjeta e imagen de vehículo, panel de filtros
└── js/
    ├── config/
    │   └── configuracion-tailwind.js   configuración única de Tailwind
    ├── componentes/
    │   ├── revelado-scroll.js          IntersectionObserver para scroll reveal
    │   ├── menu-movil.js                apertura/cierre del menú en mobile
    │   ├── formulario-contacto.js       validación y confirmación de formularios
    │   └── favoritos.js                 botón de favoritos en el catálogo
    └── principal.js                     punto de entrada que inicializa todo
```

## Mejoras realizadas sobre la versión original

- Separación total de CSS y JavaScript: ya no hay bloques `<style>` ni `<script>` inline en el HTML.
- Una sola configuración de Tailwind compartida por las 4 páginas (antes estaba duplicada y desincronizada en cada archivo).
- Navegación corregida: los enlaces del menú apuntaban a `#` en todas las páginas; ahora enlazan correctamente entre `index.html`, `catalogo.html`, `servicios.html` y `contacto.html`.
- Menú móvil funcional: el botón de hamburguesa no abría ningún panel; ahora despliega la navegación en pantallas chicas.
- Formularios de contacto y de cita con validación básica y mensaje de confirmación en pantalla.
- Botón de favoritos funcional en las tarjetas del catálogo.
- Se renombró `innit.html` a `index.html` para que el sitio funcione como documento de inicio por defecto en cualquier servidor.
- Se eliminaron clases y atributos sin efecto real (`full-width`, `docked`, `fill-1`, `data-weight="fill"`) y textos `alt` con placeholders sin completar (`{{DATA:IMAGE...}}`).
- Textos `alt` traducidos al español para mantener consistencia con el resto del contenido.

## Cómo verlo localmente

Los archivos JavaScript usan módulos ES (`type="module"`), que los navegadores bloquean por política CORS si el HTML se abre directamente como archivo local (`file://`). Para que todo funcione hay que servir la carpeta con un servidor HTTP simple, por ejemplo:

```bash
python3 -m http.server 8000
```

y luego abrir `http://localhost:8000` en el navegador.

## Notas

- El buscador, los filtros del catálogo y la paginación son elementos de presentación (sin lógica de filtrado real), ya que no hay una base de datos de vehículos detrás. Quedan como punto de partida para conectar a una API o a datos reales.
- Las imágenes se siguen sirviendo desde URLs externas (`googleusercontent.com`) tal como venían en el proyecto original.
