"use strict";

const fs = require("fs");
const path = require("path");
const { execSync, execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "out");
const zipName = "precerulo-php-installable.zip";
const zipPath = path.join(root, zipName);
const zipOnly = process.argv.includes("--zip-only");

if (!zipOnly) {
  const nextDir = path.join(root, ".next");
  if (fs.existsSync(nextDir)) {
    console.log("Limpiando carpeta .next anterior...");
    try {
      fs.rmSync(nextDir, { recursive: true, force: true, maxRetries: 3 });
    } catch (e) {
      if (e.code === "EPERM" || e.code === "EBUSY") {
        console.error("\nError: No se puede borrar .next (archivos en uso).");
        console.error("  → Cierra el servidor de desarrollo (npm run dev) si está corriendo.");
        console.error("  → Cierra Cursor/VS Code sobre la carpeta del proyecto si hace falta.");
        console.error("  → Borra manualmente la carpeta .next y ejecuta de nuevo: npm run build:php");
        process.exit(1);
      }
      throw e;
    }
  }
  console.log("Building Next.js static export...\n");
  execSync("npm run build", { stdio: "inherit", cwd: root });
}

if (!fs.existsSync(outDir)) {
  console.error("Error: carpeta 'out' no encontrada. Ejecuta antes 'npm run build'.");
  process.exit(1);
}

console.log(zipOnly ? "Creando ZIP desde carpeta out/...\n" : "\nCreando ZIP instalable...");

const isWindows = process.platform === "win32";

if (fs.existsSync(zipPath)) fs.rmSync(zipPath);

if (isWindows) {
  // Se usa el tar.exe de Windows (bsdtar) en vez de Compress-Archive:
  // Compress-Archive guarda las rutas con "\" y al descomprimir en un servidor
  // Linux (cPanel) las carpetas se rompen. bsdtar usa "/" e incluye .htaccess.
  const winTar = path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
  if (!fs.existsSync(winTar)) {
    console.error("Error: no se encontró " + winTar + " (requiere Windows 10 o superior).");
    process.exit(1);
  }
  const entries = fs.readdirSync(outDir);
  execFileSync(winTar, ["-a", "-c", "-f", zipPath, "-C", outDir, ...entries], {
    stdio: "inherit",
  });
} else {
  execSync(`zip -r "${zipPath}" .`, { stdio: "inherit", cwd: outDir });
}

const stat = fs.statSync(zipPath);
const sizeMB = (stat.size / 1024 / 1024).toFixed(2);

console.log(`\nInstalable creado: ${zipName}`);
console.log(`Tamaño: ${sizeMB} MB`);
console.log("\nSube el contenido del ZIP a la raíz de tu hosting (public_html o similar).");
