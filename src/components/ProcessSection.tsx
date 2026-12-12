import React from 'react';
import { CONSULTATIVE_METHODOLOGY, CLIENT_SECTORS } from '../data/companyData';
import { DynamicIcon } from './DynamicIcon';
import { DigitalSolutionsBlock } from './DigitalSolutionsBlock';
import { JobOpportunitiesBlock } from './JobOpportunitiesBlock';
import { Workflow, CheckCircle, ArrowRight } from 'lucide-react';

interface ProcessSectionProps {
  onRequestQuote: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onRequestQuote }) => {
  return (
    <section id="metodologia" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Workflow className="w-3.5 h-3.5 text-amber-600" />
            <span>Ciclo de Trabajo Consultivo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Metodología de Acompañamiento <span className="text-amber-600">Optimum</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base max-w-2xl mx-auto font-normal">
            No creemos en soluciones empaquetadas. Nuestro marco de 4 etapas asegura un entendimiento genuino de tu negocio, ejecución rigurosa y transferencia real de capacidades.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* 4 Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {CONSULTATIVE_METHODOLOGY.map((item, index) => (
            <div
              key={item.step}
              className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all flex flex-col group"
            >
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black text-slate-300 group-hover:text-amber-500 transition-colors">
                  {item.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-sm">
                  <DynamicIcon name={item.icon} className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-1">
                {item.title}
              </h3>
              
              <div className="text-xs font-semibold text-amber-600 mb-3">
                {item.shortDesc}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                {item.details}
              </p>

              <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Entregable auditable</span>
              </div>
            </div>
          ))}
        </div>

        {/* Digital Solutions Block */}
        <DigitalSolutionsBlock onRequestQuote={onRequestQuote} />

        {/* Job Opportunities Block */}
        <JobOpportunitiesBlock />

        {/* Industrial Sectors Served */}
        <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-12">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 block">
              Experiencia Multisectorial en Honduras
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Sectores que Confían en Nuestra Consultoría de Talento
            </h3>
            <p className="text-slate-300 text-sm mt-2">
              Adaptamos descriptores de puesto, matrices de DNC y perfiles de reclutamiento a las dinámicas operativas específicas de cada rubro en San Pedro Sula y Centroamérica.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CLIENT_SECTORS.map((sector, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex flex-col items-center text-center gap-2.5 hover:bg-slate-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                  <DynamicIcon name={sector.icon} className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-200 leading-snug">
                  {sector.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              ¿Tu empresa pertenece a otro sector? Diseñamos la solución a la medida de tu industria.
            </div>
            <button
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <span>Conversar con un Consultor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
