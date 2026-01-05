const fs = require('fs');
const path = require('path');

function createPlaceholderSVG(title, subtitle) {
  return `<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#7c3aed;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#grad)"/>
  <text x="400" y="280" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${title}</text>
  <text x="400" y="320" font-family="Arial, sans-serif" font-size="18" fill="rgba(255,255,255,0.9)" text-anchor="middle">${subtitle}</text>
  <text x="400" y="360" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.7)" text-anchor="middle">Imagen de ejemplo - Reemplazar con foto real</text>
</svg>`;
}

const basePath = path.join(__dirname, '../public/images/casos');
if (!fs.existsSync(basePath)) {
  fs.mkdirSync(basePath, { recursive: true });
}

// Lista de imágenes de casos
const casosImages = [
  { file: 'penco-cerro-chepe-1.jpg', title: 'Cerro Chepe', caption: 'Vista del Cerro Chepe' },
  { file: 'penco-cerro-chepe-2.jpg', title: 'Recorrido Guiado', caption: 'Recorridos guiados comunitarios' },
  { file: 'penco-cerro-chepe-3.jpg', title: 'Organización', caption: 'Organización vecinal' },
  { file: 'penco-cerro-chepe-4.jpg', title: 'Ecosistema', caption: 'Ecosistema protegido' },
  { file: 'valparaiso-1.jpg', title: 'Quebrada Recuperada', caption: 'Quebrada recuperada' },
  { file: 'valparaiso-2.jpg', title: 'Sendero Comunitario', caption: 'Senderos seguros para la comunidad' },
  { file: 'valparaiso-3.jpg', title: 'Reforestación', caption: 'Reforestación participativa' },
  { file: 'valparaiso-4.jpg', title: 'Señalética', caption: 'Señalética que rescata la historia' },
  { file: 'valparaiso-5.jpg', title: 'Minga', caption: 'Trabajo comunitario' },
  { file: 'penalolen-1.jpg', title: 'Parque Natural', caption: 'Parque natural precordillerano' },
  { file: 'penalolen-2.jpg', title: 'Recorrido Guiado', caption: 'Recorridos guiados educativos' },
  { file: 'penalolen-3.jpg', title: 'Zona Protegida', caption: 'Zonas de resguardo ecológico' },
  { file: 'penalolen-4.jpg', title: 'Programa Educativo', caption: 'Programas educativos permanentes' },
  { file: 'penalolen-5.jpg', title: 'Diálogo', caption: 'Visión compartida comunitaria' },
  { file: 'penalolen-6.jpg', title: 'Uso Público', caption: 'Uso público responsable' },
  { file: 'penco-parque-1.jpg', title: 'Parque Para Penco', caption: 'Vista del Parque Para Penco' },
  { file: 'penco-parque-2.jpg', title: 'Ecosistema Nativo', caption: 'Ecosistema nativo protegido' },
  { file: 'penco-parque-3.jpg', title: 'Sendero Tradicional', caption: 'Senderos tradicionales oficializados' },
  { file: 'penco-parque-4.jpg', title: 'Señalética', caption: 'Señalética interpretativa' },
  { file: 'penco-parque-5.jpg', title: 'Actividad Comunitaria', caption: 'Uso comunitario del territorio' },
];

casosImages.forEach(({ file, title, caption }) => {
  const filePath = path.join(basePath, file);
  fs.writeFileSync(filePath, createPlaceholderSVG(title, caption));
});

console.log(`✓ ${casosImages.length} imágenes de casos generadas`);

