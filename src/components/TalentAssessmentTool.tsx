import React, { useState } from 'react';
import { SERVICES_PORTFOLIO } from '../data/companyData';
import { DynamicIcon } from './DynamicIcon';
import { HelpCircle, Sparkles, ArrowRight, CheckCircle2, Compass } from 'lucide-react';

interface TalentAssessmentToolProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export const TalentAssessmentTool: React.FC<TalentAssessmentToolProps> = ({
  onSelectServiceForQuote,
}) => {
  const [selectedChallengeIndex, setSelectedChallengeIndex] = useState<number>(0);

  const challenges = [
    {
      label: 'Búsqueda de ejecutivos, líderes o perfiles técnicos de difícil cobertura',
      serviceId: 'headhunting',
      tag: 'Atracción',
    },
    {
      label: 'Errores operativos frecuentes o necesidad de capacitar al personal con impacto medible',
      serviceId: 'programas-formacion',
      tag: 'Capacitación',
    },
    {
      label: 'Falta de métricas objetivas para evaluar, retroalimentar y premiar el desempeño',
      serviceId: 'evaluaciones-desempeno',
      tag: 'Desempeño',
    },
    {
      label: 'Procesos desordenados, improvisación o necesidad de estandarizar procedimientos',
      serviceId: 'politicas-procedimientos',
      tag: 'Procesos',
    },
    {
      label: 'Ambigüedad en funciones, organigrama desactualizado o preparación para ISO 9001',
      serviceId: 'organigrama-perfiles',
      tag: 'Estructura ISO',
    },
    {
      label: 'Riesgo de vacante crítica si un puesto clave renuncia; falta de plan de relevo',
      serviceId: 'planes-carrera-sucesion',
      tag: 'Retención',
    },
    {
      label: 'Desmotivación del personal, rumores, descontento o incremento de rotación',
      serviceId: 'clima-laboral',
      tag: 'Clima Laboral',
    },
  ];

  const activeChallenge = challenges[selectedChallengeIndex];
  const recommendedService = SERVICES_PORTFOLIO.find((s) => s.id === activeChallenge.serviceId) || SERVICES_PORTFOLIO[0];

  return (
    <section id="diagnostico" className="py-20 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-600" />
            <span>Herramienta Interactiva B2B</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Diagnóstico Rápido de <span className="text-amber-600">Necesidades de Talento</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base max-w-2xl mx-auto font-normal">
            Selecciona el principal desafío que enfrenta hoy tu departamento o empresa para identificar la solución técnica más adecuada de nuestro portafolio.
          </p>
        </div>

        {/* Assessment Interactive Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options List */}
          <div className="lg:col-span-6 space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
              ¿Cuál es la situación prioritaria en tu empresa?
            </label>
            {challenges.map((item, index) => {
              const isSelected = selectedChallengeIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedChallengeIndex(index)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.01]'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                    isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold leading-snug">
                      {item.label}
                    </p>
                    <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded mt-1.5 ${
                      isSelected ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Solution Recommendation Card */}
          <div className="lg:col-span-6 sticky top-24">
            <div className="rounded-2xl bg-white border-2 border-amber-400/80 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Solución Estratégica Recomendada</span>
              </div>

              <div className="flex items-center gap-3 my-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-md">
                  <DynamicIcon name={recommendedService.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                    {recommendedService.title}
                  </h3>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {recommendedService.categoryLabel}
                  </span>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {recommendedService.shortDescription}
              </p>

              {/* Specific Value Box */}
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80 mb-6 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Impacto Operativo & Resultados:
                </div>
                <p className="text-xs sm:text-sm text-slate-800 font-medium">
                  {recommendedService.businessImpact}
                </p>
                <div className="pt-2 border-t border-amber-200/60 flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Proceso estructurado en {recommendedService.process.length} etapas garantizadas</span>
                </div>
              </div>

              {/* Direct Action Quote Button */}
              <button
                onClick={() => onSelectServiceForQuote(recommendedService.id)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-500/20 transition-all text-sm cursor-pointer"
              >
                <span>Cotizar {recommendedService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-400 text-center mt-3">
                Preseleccionaremos este servicio en el formulario de contacto oficial.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
