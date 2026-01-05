import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, date, tags, content, slug } = body;

    if (!title || !description || !date || !content) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      );
    }

    const contentDir = path.join(process.cwd(), "content", "posts");
    
    // Asegurar que el directorio existe
    if (!fs.existsSync(contentDir)) {
      fs.mkdirSync(contentDir, { recursive: true });
    }

    const frontMatter = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${description.replace(/"/g, '\\"')}"
date: "${date}"
${tags && tags.length > 0 ? `tags:\n${tags.map((tag: string) => `  - "${tag.replace(/"/g, '\\"')}"`).join("\n")}\n` : ""}---
`;

    const fileContent = frontMatter + "\n" + content;
    const filePath = path.join(contentDir, `${slug}.md`);

    // Verificar si el archivo ya existe
    if (fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Ya existe un post con ese slug. Por favor, cambia el título." },
        { status: 409 }
      );
    }

    fs.writeFileSync(filePath, fileContent, "utf8");

    return NextResponse.json({
      success: true,
      message: "Post creado exitosamente",
      slug,
      path: `/blog/${slug}`,
    });
  } catch (error) {
    console.error("Error al crear post:", error);
    return NextResponse.json(
      { error: "Error al crear el post" },
      { status: 500 }
    );
  }
}


