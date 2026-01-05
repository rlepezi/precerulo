"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"post" | "caso" | "imagen">("post");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [postForm, setPostForm] = useState({
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    tags: "",
    content: "",
  });

  const [casoForm, setCasoForm] = useState({
    slug: "",
    title: "",
    location: "",
    summary: "",
    tags: "",
    content: "",
  });

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const slug = postForm.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const tags = postForm.tags.split(",").map((t) => t.trim()).filter(Boolean);

      const response = await fetch("/api/admin/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...postForm,
          tags,
          slug,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Post creado exitosamente" });
        setPostForm({
          title: "",
          description: "",
          date: new Date().toISOString().split("T")[0],
          tags: "",
          content: "",
        });
      } else {
        setMessage({ type: "error", text: data.error || "Error al crear el post" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error al crear el post" });
    } finally {
      setLoading(false);
    }
  };

  const handleCasoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const slug = casoForm.slug || casoForm.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const tags = casoForm.tags.split(",").map((t) => t.trim()).filter(Boolean);

      const response = await fetch("/api/admin/caso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...casoForm,
          tags,
          slug,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Caso creado exitosamente" });
        setCasoForm({
          slug: "",
          title: "",
          location: "",
          summary: "",
          tags: "",
          content: "",
        });
      } else {
        setMessage({ type: "error", text: data.error || "Error al crear el caso" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error al crear el caso" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gestiona el contenido del sitio web de forma sencilla
        </p>
      </div>

      {message && (
        <div
          className={`rounded-lg p-4 ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-50"
              : "bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-50"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex gap-2 border-b">
        <button
          onClick={() => setActiveTab("post")}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === "post"
              ? "border-b-2 border-emerald-600 text-emerald-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Nuevo Post
        </button>
        <button
          onClick={() => setActiveTab("caso")}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === "caso"
              ? "border-b-2 border-emerald-600 text-emerald-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Nuevo Caso
        </button>
        <button
          onClick={() => setActiveTab("imagen")}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === "imagen"
              ? "border-b-2 border-emerald-600 text-emerald-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Agregar Imagen
        </button>
      </div>

      {activeTab === "post" && (
        <form onSubmit={handlePostSubmit} className="space-y-4 rounded-lg border bg-surface p-6">
          <div>
            <label className="block text-sm font-medium">Título *</label>
            <input
              type="text"
              required
              value={postForm.title}
              onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Descripción *</label>
            <textarea
              required
              value={postForm.description}
              onChange={(e) => setPostForm({ ...postForm, description: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Fecha *</label>
            <input
              type="date"
              required
              value={postForm.date}
              onChange={(e) => setPostForm({ ...postForm, date: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Tags (separados por comas)</label>
            <input
              type="text"
              value={postForm.tags}
              onChange={(e) => setPostForm({ ...postForm, tags: e.target.value })}
              placeholder="educación ambiental, territorio"
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Contenido (Markdown) *</label>
            <textarea
              required
              value={postForm.content}
              onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm"
              rows={10}
            />
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Creando..." : "Crear Post"}
          </Button>
        </form>
      )}

      {activeTab === "caso" && (
        <form onSubmit={handleCasoSubmit} className="space-y-4 rounded-lg border bg-surface p-6">
          <div>
            <label className="block text-sm font-medium">Slug (URL amigable)</label>
            <input
              type="text"
              value={casoForm.slug}
              onChange={(e) => setCasoForm({ ...casoForm, slug: e.target.value })}
              placeholder="penco-parque-para-penco"
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Se generará automáticamente desde el título si está vacío
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium">Título *</label>
            <input
              type="text"
              required
              value={casoForm.title}
              onChange={(e) => setCasoForm({ ...casoForm, title: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Ubicación *</label>
            <input
              type="text"
              required
              value={casoForm.location}
              onChange={(e) => setCasoForm({ ...casoForm, location: e.target.value })}
              placeholder="Penco, Región del Biobío"
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Resumen *</label>
            <textarea
              required
              value={casoForm.summary}
              onChange={(e) => setCasoForm({ ...casoForm, summary: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Tags (separados por comas)</label>
            <input
              type="text"
              value={casoForm.tags}
              onChange={(e) => setCasoForm({ ...casoForm, tags: e.target.value })}
              placeholder="conservación, colaboración público-privada"
              className="mt-1 w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Contenido (Markdown) *</label>
            <textarea
              required
              value={casoForm.content}
              onChange={(e) => setCasoForm({ ...casoForm, content: e.target.value })}
              className="mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm"
              rows={12}
            />
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Creando..." : "Crear Caso"}
          </Button>
        </form>
      )}

      {activeTab === "imagen" && (
        <div className="rounded-lg border bg-surface p-6">
          <h2 className="mb-4 text-xl font-semibold">Agregar Imágenes</h2>
          <div className="space-y-4">
            <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-950/40">
              <h3 className="mb-2 font-medium">Instrucciones:</h3>
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                <li>
                  Copia tus imágenes a la carpeta correspondiente en{" "}
                  <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
                    public/images/
                  </code>
                </li>
                <li>
                  <strong>Posts:</strong>{" "}
                  <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
                    public/images/posts/
                  </code>
                </li>
                <li>
                  <strong>Casos:</strong>{" "}
                  <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
                    public/images/casos/
                  </code>
                </li>
                <li>
                  <strong>Galería:</strong>{" "}
                  <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
                    public/images/galeria/
                  </code>
                </li>
                <li>
                  <strong>Hero/Portada:</strong>{" "}
                  <code className="rounded bg-emerald-100 px-1 dark:bg-emerald-900">
                    public/images/hero/
                  </code>
                </li>
              </ol>
            </div>
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-900">
              <h3 className="mb-2 font-medium">Referencia en contenido:</h3>
              <p className="text-sm text-muted-foreground">
                Para usar una imagen en un post o caso, usa:
              </p>
              <pre className="mt-2 rounded bg-slate-100 p-2 text-xs dark:bg-slate-800">
                {`![Descripción de la imagen](/images/posts/nombre-imagen.jpg)`}
              </pre>
              <p className="mt-4 text-sm text-muted-foreground">
                O si está en otra carpeta:
              </p>
              <pre className="mt-2 rounded bg-slate-100 p-2 text-xs dark:bg-slate-800">
                {`![Descripción](/images/casos/imagen-caso.jpg)`}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


