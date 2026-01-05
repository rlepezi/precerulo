# Guía para Agregar Contenido

Esta guía te ayudará a agregar imágenes y contenido al sitio web de PRECERULO de forma sencilla.

## 📝 Panel de Administración

Visita `/admin` en tu sitio para acceder al panel de administración visual donde puedes:

- ✅ Crear nuevos posts (noticias/blog)
- ✅ Agregar nuevos casos inspiradores
- ✅ Ver instrucciones para agregar imágenes

## 🖼️ Agregar Imágenes

### Estructura de Carpetas

Las imágenes deben guardarse en la carpeta `public/images/` dentro de subcarpetas organizadas:

```
public/images/
├── hero/          # Imágenes de portada
├── galeria/       # Imágenes para la galería
├── posts/         # Imágenes para posts del blog
└── casos/         # Imágenes para casos inspiradores
```

### Pasos para Agregar una Imagen

1. **Prepara tu imagen**: Asegúrate de que tenga un formato web (JPG, PNG, WebP)
2. **Optimiza el tamaño**: Idealmente menos de 500KB para mejor rendimiento
3. **Nombra la imagen**: Usa nombres descriptivos en minúsculas con guiones
   - ✅ `cerro-sendero-verano.jpg`
   - ❌ `IMAGEN 1 (2).jpg`
4. **Copia a la carpeta correcta**: Coloca la imagen en la subcarpeta apropiada
5. **Referencia en contenido**: Usa la ruta `/images/carpeta/nombre-imagen.jpg`

### Ejemplos de Uso

#### En Posts o Casos (Markdown)
```markdown
![Descripción de la imagen](/images/posts/caminata-comunitaria.jpg)
```

#### En archivos JSON (home.json)
```json
{
  "src": "/images/galeria/flora-quillay.jpg",
  "alt": "Detalle de hojas de quillay"
}
```

## ✍️ Agregar Contenido

### Opción 1: Panel de Administración (Recomendado)

1. Ve a `http://localhost:3000/admin` (o tu dominio)
2. Selecciona la pestaña correspondiente (Post o Caso)
3. Completa el formulario
4. Haz clic en "Crear"

### Opción 2: Manualmente

#### Agregar un Post

1. Crea un archivo nuevo en `content/posts/` con formato: `nombre-del-post.md`
2. Usa este formato:

```markdown
---
title: "Título del Post"
description: "Descripción breve"
date: "2025-01-15"
tags:
  - "tag1"
  - "tag2"
---

Contenido del post en Markdown aquí.

Puedes usar **negrita**, *cursiva*, listas, etc.
```

#### Agregar un Caso Inspirador

**Paso 1**: Crear el archivo Markdown

Crea `content/casos/nombre-del-caso.md`:

```markdown
---
title: "Título del Caso"
description: "Descripción breve"
---

Contenido completo del caso aquí...
```

**Paso 2**: Agregar al listado

Edita `content/casos.json` y agrega una entrada:

```json
{
  "slug": "nombre-del-caso",
  "title": "Título del Caso",
  "location": "Ubicación, Región",
  "summary": "Resumen breve del caso",
  "tags": ["tag1", "tag2"],
  "readMorePath": "/casos/nombre-del-caso"
}
```

#### Editar Contenido de la Página Principal

Edita `content/home.json` para modificar:
- Texto del hero
- Información sobre la organización
- Galería de imágenes
- Estadísticas

## 📋 Checklist de Buenas Prácticas

### Imágenes
- [ ] Tamaño optimizado (< 500KB preferiblemente)
- [ ] Formato apropiado (JPG para fotos, PNG para logos/gráficos)
- [ ] Nombre descriptivo sin espacios
- [ ] Texto alternativo descriptivo (alt text)
- [ ] Ubicada en la carpeta correcta

### Contenido
- [ ] Título claro y descriptivo
- [ ] Descripción breve y atractiva
- [ ] Fecha correcta (formato YYYY-MM-DD)
- [ ] Tags relevantes (máximo 3-5)
- [ ] Contenido bien estructurado con Markdown
- [ ] Sin errores de ortografía

### Casos
- [ ] Slug único (sin espacios, en minúsculas)
- [ ] Ubicación completa y correcta
- [ ] Resumen conciso pero informativo
- [ ] Entrada agregada a `casos.json`

## 🔍 Verificar Cambios

Después de agregar contenido:

1. **Reinicia el servidor de desarrollo** si es necesario:
   ```bash
   npm run dev
   ```

2. **Visita las páginas**:
   - Posts: `/blog` (si existe) o el post individual
   - Casos: `/casos`
   - Página principal: `/`

3. **Revisa las imágenes**: Asegúrate de que se muestren correctamente

## 🆘 Solución de Problemas

### Las imágenes no se muestran
- Verifica que la ruta sea correcta (empieza con `/images/`)
- Asegúrate de que el archivo existe en `public/images/`
- Reinicia el servidor de desarrollo

### El contenido no aparece
- Verifica que el archivo esté en la carpeta correcta
- Revisa que el formato JSON o Markdown sea válido
- Mira la consola del servidor para errores

### Error al crear desde el panel
- Asegúrate de completar todos los campos requeridos (*)
- Verifica que el slug no esté duplicado
- Revisa los permisos de escritura en las carpetas

## 📚 Recursos Adicionales

- **Markdown Guide**: [Markdown Syntax](https://www.markdownguide.org/)
- **Optimización de imágenes**: Usa herramientas como [Squoosh](https://squoosh.app/) o [TinyPNG](https://tinypng.com/)

---

¿Tienes preguntas? Revisa la documentación o contacta al equipo técnico.


