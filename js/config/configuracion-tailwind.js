// Configuración única de Tailwind CSS compartida por todas las páginas del sitio.
// Antes esta configuración estaba duplicada (con pequeñas diferencias) en cada HTML.
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#c8c6c5",
                "primary-fixed": "#e5e2e1",
                "primary-fixed-dim": "#c8c6c5",
                "primary-container": "#1a1a1a",
                "on-primary": "#313030",
                "on-primary-container": "#848282",
                "on-primary-fixed": "#1c1b1b",
                "on-primary-fixed-variant": "#474746",
                "secondary": "#c6c6c6",
                "secondary-fixed": "#e3e2e2",
                "secondary-fixed-dim": "#c6c6c6",
                "secondary-container": "#484949",
                "on-secondary": "#2f3131",
                "on-secondary-container": "#b8b8b8",
                "on-secondary-fixed": "#1a1c1c",
                "on-secondary-fixed-variant": "#464747",
                "tertiary": "#ffb3b1",
                "tertiary-fixed": "#ffdad8",
                "tertiary-fixed-dim": "#ffb3b1",
                "tertiary-container": "#3e0007",
                "on-tertiary": "#680011",
                "on-tertiary-container": "#f92e44",
                "on-tertiary-fixed": "#410007",
                "on-tertiary-fixed-variant": "#92001d",
                "error": "#ffb4ab",
                "error-container": "#93000a",
                "on-error": "#690005",
                "on-error-container": "#ffdad6",
                "background": "#121414",
                "on-background": "#e2e2e2",
                "surface": "#121414",
                "surface-dim": "#121414",
                "surface-bright": "#38393a",
                "surface-tint": "#c8c6c5",
                "surface-variant": "#333535",
                "on-surface": "#e2e2e2",
                "on-surface-variant": "#c4c7c7",
                "surface-container-lowest": "#0c0f0f",
                "surface-container-low": "#1a1c1c",
                "surface-container": "#1e2020",
                "surface-container-high": "#282a2b",
                "surface-container-highest": "#333535",
                "outline": "#8e9192",
                "outline-variant": "#444748",
                "inverse-surface": "#e2e2e2",
                "inverse-on-surface": "#2f3131",
                "inverse-primary": "#5f5e5e",
                "brand-red": "#E31837",
                "brand-red-text": "#FF4D6A"
            },
            borderRadius: {
                DEFAULT: "0.125rem",
                lg: "0.25rem",
                xl: "0.5rem",
                full: "9999px"
            },
            spacing: {
                "container-max": "1440px",
                base: "8px",
                gutter: "24px",
                "section-gap-mobile": "64px",
                "section-gap-desktop": "120px"
            },
            fontFamily: {
                "label-caps": ["Inter"],
                "body-md": ["Inter"],
                "body-lg": ["Inter"],
                "headline-md": ["Montserrat"],
                "headline-lg": ["Montserrat"],
                "headline-lg-mobile": ["Montserrat"],
                "headline-display": ["Montserrat"],
                "price-display": ["Montserrat"]
            },
            fontSize: {
                "label-caps": ["12px", { lineHeight: "1.2", letterSpacing: "0.1em", fontWeight: "700" }],
                "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
                "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
                "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "700" }],
                "headline-lg": ["48px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" }],
                "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
                "headline-display": ["clamp(2.25rem, 6vw, 5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "900" }],
                "price-display": ["24px", { lineHeight: "1", fontWeight: "700" }]
            }
        }
    }
};
