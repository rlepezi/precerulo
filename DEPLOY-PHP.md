# Desplegar PRECERULO en un servidor PHP (Apache)

El proyecto se exporta como **sitio estático** (HTML, CSS, JS). No requiere Node.js ni PHP en el servidor; solo Apache (o Nginx) sirviendo archivos estáticos.

---

## 1. Generar el instalable

En la carpeta del proyecto (`precerulo-web`):

```bash
npm install
npm run build:php
```

Esto:

1. Ejecuta `next build` (export estático → carpeta `out/`).
2. Crea el archivo **`precerulo-php-installable.zip`** en la raíz del proyecto.

**Si sale error `EPERM` o "operation not permitted"** (p. ej. al borrar `.next`):

1. **Cierra el servidor de desarrollo** si lo tienes corriendo (`npm run dev`).
2. Borra manualmente la carpeta **`.next`** dentro de `precerulo-web`.
3. Vuelve a ejecutar `npm run build:php`.

**Si prefieres hacer build y ZIP por separado:**

```bash
npm run build
npm run package:php
```

`package:php` solo empaqueta el contenido de `out/` en el ZIP (sin volver a construir).

---

## 2. Subir al servidor

1. Descomprime `precerulo-php-installable.zip` en tu equipo.
2. Sube **todo el contenido** (carpetas y archivos) a la raíz del sitio en tu hosting:
   - **cPanel / public_html**: dentro de `public_html` o la carpeta del dominio.
   - **FTP**: normalmente `public_html`, `www`, `httpdocs` o similar.

Estructura que debe quedar en el servidor:

```
public_html/    (o la raíz de tu sitio)
├── index.html
├── 404.html
├── .htaccess
├── _next/
├── images/
├── logo/
├── historia/
├── ecosistema/
├── casos/
├── blog/
├── participa/
├── donar/
├── galeria/
├── contacto/
└── admin/
```

No subas la carpeta `out` como tal; sube **el contenido** que hay dentro del ZIP.

---

## 3. Comprobar

- Abre tu dominio (ej. `https://tudominio.cl`).
- Revisa inicio, historia, ecosistema, casos, blog, participa, donar, galería y contacto.

---

## 4. Limitaciones en hosting PHP estático

| Funcionalidad | En servidor PHP |
|---------------|------------------|
| Sitio estático (todas las páginas) | ✅ Funciona |
| Formulario / Panel admin (`/admin`) | ❌ No funciona (las APIs no se ejecutan) |
| Añadir noticias o casos desde el sitio | ❌ No disponible |

Para **añadir o editar contenido** en este tipo de hosting:

- Edita los archivos en `content/` (por ejemplo `content/posts/*.md`, `content/casos/*.md`, `content/historia.md`) en tu proyecto local.
- Vuelve a ejecutar `npm run build:php` y sube de nuevo el contenido del ZIP al servidor.

---

## 5. Si algo falla

- **404 en todas las rutas**: comprueba que subiste el contenido del ZIP en la raíz del sitio (no dentro de una subcarpeta) y que existe `index.html` y `.htaccess`.
- **404 solo en algunas páginas**: asegúrate de haber subido también las carpetas `historia`, `ecosistema`, `casos`, `blog`, etc.
- **Estilos o JS rotos**: revisa que la carpeta `_next` se subió correctamente y que las rutas en el HTML apuntan a tu dominio (no a `localhost`).

Si tu hosting usa **Nginx** en lugar de Apache, el `.htaccess` no se usa. En ese caso, configura el `error_page` 404 para que apunte a `/404.html` y, si hace falta, las redirecciones equivalentes.
