const fs = require('fs');
const path = require('path');

// Función para crear una imagen SVG placeholder
function createPlaceholderSVG(title, subtitle, category = 'flora') {
  const colors = {
    flora: { start: '#10b981', end: '#059669' },
    fauna: { start: '#3b82f6', end: '#2563eb' },
    insectos: { start: '#f59e0b', end: '#d97706' },
    historia: { start: '#10b981', end: '#059669' },
    casos: { start: '#8b5cf6', end: '#7c3aed' }
  };
  
  const color = colors[category] || colors.flora;
  
  return `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color.start};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color.end};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#grad)"/>
  <text x="400" y="280" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${title}</text>
  <text x="400" y="320" font-family="Arial, sans-serif" font-size="18" fill="rgba(255,255,255,0.9)" text-anchor="middle">${subtitle}</text>
  <text x="400" y="360" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.7)" text-anchor="middle">Imagen de ejemplo - Reemplazar con foto real</text>
</svg>`;
}

// Leer el JSON de ecosistema
const ecosistemaPath = path.join(__dirname, '../content/ecosistema.json');
const ecosistema = JSON.parse(fs.readFileSync(ecosistemaPath, 'utf8'));

const basePath = path.join(__dirname, '../public/images');

// Generar imágenes de flora
ecosistema.flora.items.forEach(item => {
  if (item.images) {
    item.images.forEach((img, idx) => {
      const filePath = path.join(basePath, img.src.replace('/images/', ''));
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const title = `${item.name} ${idx + 1}`;
      fs.writeFileSync(filePath, createPlaceholderSVG(title, img.caption || img.alt, 'flora'));
    });
  }
});

// Generar imágenes de fauna
ecosistema.fauna.items.forEach(item => {
  if (item.images) {
    item.images.forEach((img, idx) => {
      const filePath = path.join(basePath, img.src.replace('/images/', ''));
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const title = `${item.name} ${idx + 1}`;
      fs.writeFileSync(filePath, createPlaceholderSVG(title, img.caption || img.alt, 'fauna'));
    });
  }
});

// Generar imágenes de insectos
ecosistema.insectos.items.forEach(item => {
  if (item.images) {
    item.images.forEach((img, idx) => {
      const filePath = path.join(basePath, img.src.replace('/images/', ''));
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const title = `${item.name} ${idx + 1}`;
      fs.writeFileSync(filePath, createPlaceholderSVG(title, img.caption || img.alt, 'insectos'));
    });
  }
});

// Generar imágenes de casos
const casosDir = path.join(__dirname, '../content/casos');
const casoFiles = fs.readdirSync(casosDir).filter(f => f.endsWith('.md'));

casoFiles.forEach(file => {
  const filePath = path.join(casosDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const frontMatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  
  if (frontMatterMatch) {
    const frontMatter = frontMatterMatch[1];
    // Buscar todas las líneas con src: en el bloque de images
    const imageMatches = frontMatter.matchAll(/src:\s*"([^"]+)"/g);
    
    for (const match of imageMatches) {
      const imgPath = match[1];
      const fullPath = path.join(basePath, imgPath.replace('/images/', ''));
      const dir = path.dirname(fullPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      // Buscar el caption correspondiente
      const lines = frontMatter.split('\n');
      let caption = 'Caso inspirador';
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes(`src: "${imgPath}"`)) {
          // Buscar caption en las siguientes líneas
          for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
            const captionMatch = lines[j].match(/caption:\s*"([^"]+)"/);
            if (captionMatch) {
              caption = captionMatch[1];
              break;
            }
          }
          break;
        }
      }
      
      const fileName = path.basename(imgPath, '.jpg');
      const title = fileName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      fs.writeFileSync(fullPath, createPlaceholderSVG(title, caption, 'casos'));
    }
  }
});

console.log('✓ Todas las imágenes placeholder han sido generadas');

