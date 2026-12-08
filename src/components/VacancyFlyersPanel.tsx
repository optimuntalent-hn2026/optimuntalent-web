import React, { useState, useEffect, useRef, useCallback } from 'react';
import { VacancyFlyer } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { useAuth } from '../context/AuthContext';
import {
  subscribeToVacancies,
  createVacancyFlyer,
  deleteVacancyFlyer,
  validateImageFile,
  readAndOptimizeImage,
} from '../utils/vacancyStorage';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Pencil,
  Check,
  X,
  ZoomIn,
  AlertCircle,
  MessageCircle,
  Mail,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';

export const VacancyFlyersPanel: React.FC = () => {
  const { isAdmin } = useAuth();

  const [flyers, setFlyers] = useState<VacancyFlyer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const updateScrollButtons = useCallback(() => {
    const el = carouselRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScrollLeft > 4 && el.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [flyers.length, isEditing, isLoading, updateScrollButtons]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 200);
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!isAdmin && isEditing) {
      setIsEditing(false);
    }
  }, [isAdmin, isEditing]);

  useEffect(() => {
    const unsubscribe = subscribeToVacancies(
      (items) => {
        setFlyers(items);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const selectedFlyer =
    selectedIndex !== null && flyers[selectedIndex] ? flyers[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight' && flyers.length > 1) {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % flyers.length));
      } else if (e.key === 'ArrowLeft' && flyers.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + flyers.length) % flyers.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, flyers.length]);

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!isAdmin || !fileList || fileList.length === 0) return;

    setErrorMsg(null);
    setStatusMsg(null);
    setIsUploading(true);

    const files = Array.from(fileList);
    const errors: string[] = [];
    let uploadedCount = 0;

    for (const file of files) {
      const validation = validateImageFile(file);
      if (!validation.valid || !validation.fileType) {
        if (validation.error) errors.push(validation.error);
        continue;
      }

      try {
        const dataUrl = await readAndOptimizeImage(file, validation.fileType);
        await createVacancyFlyer({
          title: 'Vacante Disponible',
          fileName: file.name,
          fileType: validation.fileType,
          dataUrl,
        });
        uploadedCount += 1;
      } catch {
        errors.push(`No se pudo subir "${file.name}".`);
      }
    }

    setIsUploading(false);

    if (uploadedCount > 0) {
      setStatusMsg(
        uploadedCount === 1
          ? 'Vacante publicada correctamente.'
          : `${uploadedCount} vacantes publicadas correctamente.`
      );
    }

    if (errors.length > 0) {
      setErrorMsg(errors.join(' '));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDeleteFlyer = async (id: string) => {
    if (!isAdmin) return;
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await deleteVacancyFlyer(id);
      setSelectedIndex(null);
      setStatusMsg('Vacante eliminada correctamente.');
    } catch {
      setErrorMsg('No se pudo eliminar la vacante. Verifica tu sesión de administrador.');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (isAdmin && !isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isAdmin) {
      void handleFilesSelected(e.dataTransfer.files);
    }
  };

  return (
    <div className="mb-5 pt-4 border-t border-slate-700/80">
      {/* Sub-section Header: Edit button is ONLY rendered for authenticated Admin */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-teal-400 shrink-0" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Plazas Vacantes
          </span>
          {flyers.length > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-teal-500/20 border border-teal-500/30 text-[10px] font-bold text-teal-300">
              {flyers.length}
            </span>
          )}
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              setIsEditing((prev) => !prev);
              setErrorMsg(null);
              setStatusMsg(null);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
              isEditing
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-slate-900/90 text-slate-200 border-slate-600 hover:border-teal-400 hover:text-teal-300'
            }`}
          >
            {isEditing ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Listo</span>
              </>
            ) : (
              <>
                <Pencil className="w-3 h-3" />
                <span>Editar</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Feedback banners (Admin edit mode only) */}
      {isAdmin && isEditing && errorMsg && (
        <div className="mb-3 p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-[11px] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {isAdmin && isEditing && statusMsg && (
        <div className="mb-3 p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-[11px] flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Multi-file Upload Area (Visible ONLY for authenticated Admin in Edit Mode) */}
      {isAdmin && isEditing && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`mb-4 p-4 rounded-xl border-2 border-dashed transition-all text-center ${
            isUploading
              ? 'border-amber-400/60 bg-amber-500/10 cursor-wait'
              : isDragging
                ? 'border-teal-400 bg-teal-500/15 cursor-pointer'
                : 'border-slate-600 bg-slate-900/70 hover:border-teal-400/70 hover:bg-slate-900 cursor-pointer'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            multiple
            onChange={(e) => void handleFilesSelected(e.target.files)}
            className="hidden"
          />
          <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto mb-2">
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
          </div>
          <p className="text-xs font-bold text-white">
            {isUploading
              ? 'Subiendo imágenes de vacantes...'
              : 'Subir una o varias imágenes de plazas vacantes'}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Selecciona o arrastra múltiples archivos en formato{' '}
            <strong className="text-teal-300">.jpg</strong> o{' '}
            <strong className="text-teal-300">.png</strong>
          </p>
        </div>
      )}

      {/* Gallery / List of All Published Vacancies */}
      {isLoading ? (
        <div className="py-4 text-center text-xs text-slate-400">
          Cargando vacantes disponibles...
        </div>
      ) : flyers.length === 0 ? (
        <div className="rounded-xl bg-slate-900/60 border border-slate-700/70 p-4 text-center">
          <p className="text-xs text-slate-400">
            {isAdmin && isEditing
              ? 'Aún no has publicado vacantes. Selecciona uno o varios archivos .jpg o .png arriba.'
              : 'No hay vacantes publicadas en este momento. Puedes enviarnos tu hoja de vida a través de nuestros canales abajo.'}
          </p>
        </div>
      ) : (
        <div className="relative">
          {flyers.length > 1 && (
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              disabled={!canScrollLeft}
              aria-label="Desplazar vacantes a la izquierda"
              title="Desplazar a la izquierda"
              className={`absolute left-1.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full border shadow-lg flex items-center justify-center transition-all ${
                canScrollLeft
                  ? 'bg-slate-950/90 hover:bg-slate-900 border-teal-400/60 text-teal-300 hover:text-white cursor-pointer'
                  : 'bg-slate-950/50 border-slate-700/60 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div
            ref={carouselRef}
            onScroll={updateScrollButtons}
            className="flex flex-row gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {flyers.map((flyer, index) => (
              <div
                key={flyer.id}
                className="shrink-0 w-[200px] sm:w-[215px] snap-start rounded-xl bg-slate-900/90 border border-slate-700/80 overflow-hidden flex flex-col group"
              >
              {/* Vacancy Image */}
              <div
                onClick={() => {
                  if (!isEditing) setSelectedIndex(index);
                }}
                className={`relative aspect-[4/5] bg-slate-950 overflow-hidden ${
                  !isEditing ? 'cursor-pointer' : ''
                }`}
              >
                <img
                  src={flyer.dataUrl}
                  alt="Plaza vacante disponible"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />

                {!(isAdmin && isEditing) ? (
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-teal-400/50 text-[11px] font-semibold text-white shadow">
                      <ZoomIn className="w-3.5 h-3.5 text-teal-400" />
                      Ver vacante
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleDeleteFlyer(flyer.id)}
                    title="Eliminar vacante"
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white shadow-md transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Action Footer */}
              <div className="p-2 bg-slate-900 border-t border-slate-800">
                {isAdmin && isEditing ? (
                  <button
                    type="button"
                    onClick={() => void handleDeleteFlyer(flyer.id)}
                    className="w-full flex items-center justify-center gap-1 py-1 rounded-md bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-[11px] font-semibold text-rose-300 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Eliminar</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="text-[10px] text-teal-400 font-medium">
                      Clic para ampliar →
                    </div>
                  </button>
                )}
              </div>
            </div>
          ))}
          </div>

          {flyers.length > 1 && (
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              disabled={!canScrollRight}
              aria-label="Desplazar vacantes a la derecha"
              title="Desplazar a la derecha"
              className={`absolute right-1.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full border shadow-lg flex items-center justify-center transition-all ${
                canScrollRight
                  ? 'bg-slate-950/90 hover:bg-slate-900 border-teal-400/60 text-teal-300 hover:text-white cursor-pointer'
                  : 'bg-slate-950/50 border-slate-700/60 text-slate-600 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Fullscreen Lightbox Modal with Multi-Item Navigation */}
      {selectedFlyer && selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900">
              <div className="min-w-0 pr-3">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 block">
                  Plaza Vacante Disponible
                  {flyers.length > 1 ? ` • ${selectedIndex + 1} de ${flyers.length}` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Cerrar vista previa"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image with Prev/Next Navigation */}
            <div className="relative p-4 bg-slate-950 flex-1 overflow-auto flex items-center justify-center">
              {flyers.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + flyers.length) % flyers.length)
                  }
                  aria-label="Vacante anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={selectedFlyer.dataUrl}
                alt="Plaza vacante disponible"
                className="max-h-[62vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
              />

              {flyers.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % flyers.length)}
                  aria-label="Siguiente vacante"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Modal Footer Apply Actions */}
            <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row gap-2.5">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hola Optimum Talent, deseo postularme y enviar mi hoja de vida para una de sus vacantes disponibles.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Postularme por WhatsApp</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                  'Postulación a Vacante Disponible - Optimum Talent'
                )}&body=${encodeURIComponent(
                  'Hola equipo de Optimum Talent,\n\nAdjunto mi hoja de vida para postularme a una de sus vacantes disponibles.'
                )}`}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Enviar CV por Correo</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
