import { Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GaleriaFotoConfig, siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const photos = siteConfig.midia.galeria;
  const [selectedPhoto, setSelectedPhoto] = useState<GaleriaFotoConfig | null>(
    null
  );

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const hasIllustrativePhotos = photos.some((p) => p.ilustrativa);

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Equipamentos e aplicações
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Galeria de caçambas e operações
            </h2>
          </div>

          {hasIllustrativePhotos && (
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Fotografias ilustrativas de apresentação do serviço, preparadas
              para substituição pelas fotos reais da empresa.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`Ampliar imagem: ${photo.legenda}`}
                className="relative block w-full aspect-[4/3] overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-amber-500"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.legenda}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-slate-950/75 text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span>{photo.categoria}</span>
                  {photo.ilustrativa && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Imagem ilustrativa</span>
                    </>
                  )}
                </div>
                <p className="text-sm font-medium text-slate-900 leading-snug">
                  {photo.legenda}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox acessível para visualização detalhada */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.legenda}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-lg overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
              <div className="text-sm font-medium text-white truncate">
                {selectedPhoto.legenda}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh]">
              <SafeImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fallbackTitle={selectedPhoto.legenda}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="px-5 py-3 bg-slate-900 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between gap-4">
              <span>{selectedPhoto.categoria}</span>
              {selectedPhoto.ilustrativa && (
                <span>Imagem ilustrativa temporária</span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
