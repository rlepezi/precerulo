import Image from "next/image";

export type ImageItem = {
  src: string;
  alt: string;
  caption?: string;
};

type ImageGalleryProps = {
  images: ImageItem[];
  className?: string;
};

export function ImageGallery({ images, className = "" }: ImageGalleryProps) {
  if (!images || images.length === 0) {
    return null;
  }

  // Limitar a 6 imágenes máximo
  const displayImages = images.slice(0, 6);

  // Determinar el layout según la cantidad de imágenes
  const getGridClass = () => {
    const count = displayImages.length;
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-1 sm:grid-cols-2";
    if (count === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    if (count === 4) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
    if (count === 5) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    // 6 imágenes
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  };

  return (
    <div className={`grid gap-4 ${getGridClass()} ${className}`}>
      {displayImages.map((image, index) => (
        <figure
          key={index}
          className="group relative overflow-hidden rounded-xl border border-emerald-100 bg-surface/90 shadow-sm transition hover:shadow-md dark:border-emerald-900 dark:bg-surface/40"
        >
          <div className="aspect-[4/3] relative overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
          {image.caption && (
            <figcaption className="px-3 py-2 text-xs text-muted-foreground">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

