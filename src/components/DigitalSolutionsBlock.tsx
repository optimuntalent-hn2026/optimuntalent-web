import React, { useEffect, useState } from 'react';
import { DigitalSolutionDefinition, DigitalSolutionId } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  DigitalSolutionUrlsMap,
  subscribeToDigitalSolutionUrls,
  saveDigitalSolutionUrl,
  deleteDigitalSolutionUrl,
  normalizeAndValidatePlatformUrl,
} from '../utils/digitalSolutionsStorage';
import {
  Laptop,
  GraduationCap,
  HeartHandshake,
  Cpu,
  CheckCircle2,
  ExternalLink,
  Pencil,
  Plus,
  Check,
  X,
  Trash2,
  Link2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react';

const DIGITAL_SOLUTIONS: DigitalSolutionDefinition[] = [
  {
    id: 'talentup-academy',
    name: 'TalentUp Academy by Optimum Talent',
    subtitle: 'Plataforma LMS de Formación Continua',
    badge: 'Aprendizaje Digital (LMS)',
    description:
      'LMS diseñado para organizaciones y personas en el cual pueden desarrollar sus competencias, aprender nuevas habilidades y adquirir nuevos conocimientos en capacitaciones a través de contenido audiovisual. Puede tomarse desde tu computadora o dispositivo móvil, en la oficina, tu hogar o cualquier lugar donde te encuentres, en el horario y espacio de tiempo que mejor se adapte a tu programación diaria, brindándote el debido certificado de completado y aprobado por cada capacitación que tomes.',
    highlights: [
      'Capacitaciones audiovisuales desde PC o móvil',
      'Disponible 24/7 según tu programación diaria',
      'Certificado de completado y aprobado por curso',
    ],
    accent: 'sky',
    iconName: 'GraduationCap',
  },
  {
    id: 'workplace-climate',
    name: 'Workplace Climate Assessment',
    subtitle: 'Diagnóstico & Mejora del Ambiente Laboral',
    badge: 'Clima Organizacional',
    description:
      'Plataforma especializada para medir el clima laboral de las empresas y proporcionar el plan de mejora de ambiente laboral orientado a cerrar las oportunidades de mejora que el estudio de clima arroje. Su instrumento de medición de clima es totalmente personalizable de acuerdo con las necesidades específicas de cada organización.',
    highlights: [
      'Medición integral del clima laboral empresarial',
      'Instrumento 100% personalizable por organización',
      'Plan de mejora accionable según resultados del estudio',
    ],
    accent: 'emerald',
    iconName: 'HeartHandshake',
  },
  {
    id: 'optimum-ats',
    name: 'Optimum Talent ATS+',
    subtitle: 'Gestión Centralizada de Talento & Empleabilidad',
    badge: 'ATS + Inteligencia Artificial',
    description:
      'Plataforma ATS que permite a las organizaciones tener sus procesos de reclutamiento, capacitación y desarrollo con tecnología centralizada. Combina captación por diversos medios, evaluaciones, inteligencia artificial y cobertura para empresas de Honduras y Centroamérica, además de permitir a las personas en búsqueda de empleo crear su perfil profesional y aplicar a las diversas plazas vacantes publicadas en la plataforma de manera totalmente gratuita.',
    highlights: [
      'Reclutamiento, capacitación y desarrollo centralizados',
      'Captación multicanal, evaluaciones e IA en Centroamérica',
      'Perfil profesional y postulación gratuita para candidatos',
    ],
    accent: 'amber',
    iconName: 'Cpu',
  },
];

interface DigitalSolutionsBlockProps {
  onRequestQuote: () => void;
}

export const DigitalSolutionsBlock: React.FC<DigitalSolutionsBlockProps> = ({
  onRequestQuote,
}) => {
  const { isAdmin } = useAuth();

  const [urls, setUrls] = useState<DigitalSolutionUrlsMap>({});
  const [editingId, setEditingId] = useState<DigitalSolutionId | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToDigitalSolutionUrls(
      (data) => {
        setUrls(data);
      },
      () => {
        // Error surfaced cleanly via FirestoreErrorInfo logging
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAdmin && editingId !== null) {
      setEditingId(null);
      setUrlInput('');
      setFeedbackError(null);
      setFeedbackSuccess(null);
    }
  }, [isAdmin, editingId]);

  const handleOpenEdit = (solutionId: DigitalSolutionId) => {
    if (!isAdmin) return;
    setEditingId(solutionId);
    setUrlInput(urls[solutionId] ?? '');
    setFeedbackError(null);
    setFeedbackSuccess(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setUrlInput('');
    setFeedbackError(null);
  };

  const handleSaveUrl = async (solutionId: DigitalSolutionId) => {
    if (!isAdmin) return;
    setFeedbackError(null);
    setFeedbackSuccess(null);

    const validation = normalizeAndValidatePlatformUrl(urlInput);
    if (!validation.valid) {
      setFeedbackError(validation.error || 'URL inválida.');
      return;
    }

    setIsSaving(true);
    try {
      await saveDigitalSolutionUrl(solutionId, urlInput);
      setEditingId(null);
      setUrlInput('');
      setFeedbackSuccess('URL de la plataforma guardada correctamente.');
    } catch (error) {
      setFeedbackError(
        error instanceof Error ? error.message : 'No se pudo guardar la URL de la plataforma.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveUrl = async (solutionId: DigitalSolutionId) => {
    if (!isAdmin) return;
    setFeedbackError(null);
    setFeedbackSuccess(null);
    setIsSaving(true);
    try {
      await deleteDigitalSolutionUrl(solutionId);
      setEditingId(null);
      setUrlInput('');
      setFeedbackSuccess('URL eliminada de la plataforma.');
    } catch (error) {
      setFeedbackError(
        error instanceof Error ? error.message : 'No se pudo eliminar la URL.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const renderIcon = (iconName: DigitalSolutionDefinition['iconName']) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
    }
  };

  const getAccentClasses = (accent: DigitalSolutionDefinition['accent']) => {
    switch (accent) {
      case 'sky':
        return {
          cardBorder: 'border-sky-200 hover:border-sky-400',
          topGradient: 'from-sky-50/90 via-white to-white',
          iconBox: 'bg-sky-600 text-white shadow-sky-600/20',
          badge: 'bg-sky-100 text-sky-800 border-sky-200',
          check: 'text-sky-600',
          ctaButton:
            'bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/15',
        };
      case 'emerald':
        return {
          cardBorder: 'border-emerald-200 hover:border-emerald-400',
          topGradient: 'from-emerald-50/90 via-white to-white',
          iconBox: 'bg-emerald-600 text-white shadow-emerald-600/20',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          check: 'text-emerald-600',
          ctaButton:
            'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/15',
        };
      case 'amber':
        return {
          cardBorder: 'border-amber-200 hover:border-amber-400',
          topGradient: 'from-amber-50/90 via-white to-white',
          iconBox: 'bg-slate-900 text-amber-400 shadow-slate-900/20',
          badge: 'bg-amber-100 text-amber-800 border-amber-200',
          check: 'text-amber-600',
          ctaButton:
            'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md shadow-amber-500/20',
        };
    }
  };

  return (
    <div id="soluciones-digitales" className="mb-20 pt-2">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3 border border-slate-200">
          <Laptop className="w-3.5 h-3.5 text-amber-600" />
          <span>Soluciones Digitales</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Conoce Nuestras <span className="text-amber-600">Soluciones Digitales</span>
        </h3>
        <p className="mt-4 text-slate-600 text-base max-w-2xl mx-auto font-normal">
          Plataformas tecnológicas especializadas para potenciar la formación continua, diagnosticar y transformar el clima laboral y centralizar tus procesos de talento humano.
        </p>
        <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Admin Feedback Toast */}
      {isAdmin && feedbackSuccess && (
        <div className="max-w-xl mx-auto mb-6 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedbackSuccess}</span>
        </div>
      )}

      {/* 3 Digital Solutions Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {DIGITAL_SOLUTIONS.map((solution) => {
          const styles = getAccentClasses(solution.accent);
          const currentUrl = urls[solution.id];
          const isCardEditing = isAdmin && editingId === solution.id;

          return (
            <div
              key={solution.id}
              className={`rounded-2xl bg-gradient-to-b ${styles.topGradient} border ${styles.cardBorder} p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              <div>
                {/* Icon & Category Badge */}
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md shrink-0 ${styles.iconBox}`}
                  >
                    {renderIcon(solution.iconName)}
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${styles.badge}`}
                  >
                    {solution.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h4 className="text-xl font-extrabold text-slate-900 leading-snug mb-1">
                  {solution.name}
                </h4>
                <div className="text-xs font-semibold text-slate-500 mb-4">
                  {solution.subtitle}
                </div>

                {/* Full Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {solution.description}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-2 mb-6 pt-4 border-t border-slate-200/70">
                  {solution.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${styles.check}`} />
                      <span className="leading-snug font-medium">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Platform Link + Admin URL Editor */}
              <div className="pt-4 border-t border-slate-200/80 space-y-3">
                {/* Inline URL Editor (Visible ONLY to authenticated Admin when editing this card) */}
                {isCardEditing ? (
                  <div className="p-3.5 rounded-xl bg-slate-900 text-white space-y-2.5 border border-slate-700 shadow-inner">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      {currentUrl ? 'Editar URL de la plataforma' : 'Agregar URL de la plataforma'}
                    </label>

                    <div className="relative">
                      <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => {
                          setUrlInput(e.target.value);
                          if (feedbackError) setFeedbackError(null);
                        }}
                        placeholder="https://plataforma.optimumtalent.com"
                        className="w-full pl-8 pr-3 py-2 rounded-lg bg-slate-800 border border-slate-600 focus:border-amber-400 text-xs text-white placeholder:text-slate-500 outline-none"
                      />
                    </div>

                    {feedbackError && (
                      <div className="p-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-200 text-[11px] flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                        <span>{feedbackError}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => void handleSaveUrl(solution.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                      >
                        {isSaving ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                        <span>Guardar URL</span>
                      </button>

                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={handleCancelEdit}
                        className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Cancelar</span>
                      </button>
                    </div>

                    {currentUrl && (
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => void handleRemoveUrl(solution.id)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-semibold text-[11px] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Quitar enlace configurado</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    {currentUrl ? (
                      <a
                        href={currentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-center leading-snug transition-all ${styles.ctaButton}`}
                      >
                        <span>¿Quieres conocer más? Haz clic en el enlace directo a la plataforma</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={isAdmin ? () => handleOpenEdit(solution.id) : onRequestQuote}
                        className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-center leading-snug bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 transition-all cursor-pointer"
                      >
                        <span>¿Quieres conocer más? Haz clic en el enlace directo a la plataforma</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}

                    {/* Admin-only Add/Edit URL button */}
                    {isAdmin && (
                      <div className="pt-1 flex items-center justify-between gap-2">
                        {currentUrl ? (
                          <span
                            className="text-[11px] text-slate-500 font-mono truncate flex-1"
                            title={currentUrl}
                          >
                            {currentUrl}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic flex-1">
                            Sin URL configurada
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => handleOpenEdit(solution.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                        >
                          {currentUrl ? (
                            <>
                              <Pencil className="w-3 h-3 text-amber-400" />
                              <span>Editar URL</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Agregar URL</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
