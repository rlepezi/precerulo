import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, title, location, summary, tags, content } = body;

    if (!title || !location || !summary || !content) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      );
    }

    const casoSlug = slug || title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Crear el archivo markdown del caso
    const casosDir = path.join(process.cwd(), "content", "casos");
    
    if (!fs.existsSync(casosDir)) {
      fs.mkdirSync(casosDir, { recursive: true });
    }

    const frontMatter = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${summary.replace(/"/g, '\\"')}"
---
`;

    const fileContent = frontMatter + "\n" + content;
    const filePath = path.join(casosDir, `${casoSlug}.md`);

    // Verificar si el archivo ya existe
    if (fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Ya existe un caso con ese slug. Por favor, cambia el slug o título." },
        { status: 409 }
      );
    }

    fs.writeFileSync(filePath, fileContent, "utf8");

    // Agregar entrada al casos.json
    const casosJsonPath = path.join(process.cwd(), "content", "casos.json");
    let casos = [];

    if (fs.existsSync(casosJsonPath)) {
      const casosContent = fs.readFileSync(casosJsonPath, "utf8");
      casos = JSON.parse(casosContent);
    }

    const casoEntry = {
      slug: casoSlug,
      title: title,
      location: location,
      summary: summary,
      tags: tags || [],
      readMorePath: `/casos/${casoSlug}`,
    };

    casos.push(casoEntry);

    fs.writeFileSync(
      casosJsonPath,
      JSON.stringify(casos, null, 2) + "\n",
      "utf8"
    );

    return NextResponse.json({
      success: true,
      message: "Caso creado exitosamente",
      slug: casoSlug,
      path: `/casos/${casoSlug}`,
    });
  } catch (error) {
    console.error("Error al crear caso:", error);
    return NextResponse.json(
      { error: "Error al crear el caso" },
      { status: 500 }
    );
  }
}


