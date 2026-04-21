# Electrígenes — Historia de la Música Electrónica

Galería interactiva que recorre los orígenes de cuatro géneros fundamentales de la música electrónica: **Techno**, **Trance**, **House** y **Drum and Bass**.

## Vista previa

La página presenta una cuadrícula de cuatro columnas con efecto de cortina y cursor flotante personalizado al pasar el ratón. Al hacer clic en cada columna se navega a la sección correspondiente, que incluye una imagen parallax con el nombre del artista pionero y un artículo con la historia del género.

## Estructura del proyecto

```
Techno-Gallery/
├── index.html          # Página principal
├── CSS/
│   ├── reset.css       # Reset y variables CSS (:root)
│   └── grid.css        # Estilos principales y media queries
├── JS/
│   └── grid.js         # Lógica del cursor flotante personalizado
└── IMG/                # Imágenes: portadas, artistas y vinilo
```

## Tecnologías

- HTML5 semántico (`<header>`, `<main>`, `<article>`, `<footer>`)
- CSS3 (CSS Grid, Flexbox, efectos parallax, transiciones)
- JavaScript vanilla (sin dependencias)
- Google Fonts: Anton, Bebas Neue, Exo 2, Montserrat Subrayada, Roboto

## Funcionalidades

- **Cursor flotante personalizado**: al entrar en la cuadrícula, el cursor del sistema desaparece y aparece un elemento circular con la etiqueta "Entra". El movimiento se suaviza mediante CSS `transition`.
- **Efecto cortina**: al hacer hover sobre cada columna, un panel de color sube desde abajo cubriendo la imagen y el texto cambia a blanco.
- **Efecto zoom en imagen**: la imagen de fondo escala suavemente al 130% con `transform: scale`.
- **Parallax**: las imágenes de los artistas usan `background-attachment: fixed` en escritorio y pasan a `scroll` en móvil para compatibilidad.

## Responsive

| Breakpoint | Disposición de la cuadrícula |
|---|---|
| > 950 px | 4 columnas |
| ≤ 950 px | 2 × 2 |
| ≤ 600 px | 1 columna, filas de 200 px |
| ≤ 450 px | 1 columna con ajuste tipográfico adicional |

## Cómo ejecutar

Abre `index.html` directamente en el navegador o sirve la carpeta con cualquier servidor estático (p. ej. la extensión Live Server de VS Code).

## Créditos

Contenido editorial sobre los pioneros del Techno (Detroit), Trance (Berlín), House (Chicago) y Drum and Bass (Londres).
