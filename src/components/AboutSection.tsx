import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Logo } from './Logo';
import { Target, Compass, Sparkles, Building2, CheckCircle, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="quienes-somos" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-amber-600" />
            <span>Filosofía Organizacional</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            ¿Quiénes Somos en <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-sky-700 to-amber-600">Optimum Talent</span>?
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-teal-500 via-amber-400 to-sky-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Who We Are Statement Box Featuring the Logo */}
        <div className="relative rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-900 text-white p-8 sm:p-12 mb-16 shadow-xl overflow-hidden border border-slate-800">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Nuestra Esencia Corporativa
              </span>
              <p className="text-xl sm:text-2xl font-semibold leading-relaxed text-slate-100">
                "{COMPANY_INFO.whoWeAre}"
              </p>
              <div className="pt-4 flex flex-wrap gap-3 text-xs font-semibold text-slate-300">
                <span className="inline-flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-teal-500/30 text-teal-300">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-400" />
                  Reclutamiento de Élite
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-amber-500/30 text-amber-300">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                  Capacitación con DNC
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-sky-500/30 text-sky-300">
                  <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                  Desarrollo Organizacional
                </span>
              </div>
            </div>

            {/* Logo Emblem Presentation */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-800/50 border border-slate-700/60 backdrop-blur-sm text-center">
              <Logo size="xl" theme="dark" showText={false} />
              <div className="mt-4">
                <div className="text-sm font-extrabold text-white">
                  OPTIMUM TALENT
                </div>
                <p className="mt-2.5 text-xs text-slate-300 leading-relaxed font-normal max-w-xs">
                  Potenciamos el talento humano en Centroamérica, impulsando el crecimiento de pequeñas, medianas y grandes empresas.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Mission & Vision Dual Executive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Misión Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 hover:shadow-lg transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
              Propósito Fundamental
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Nuestra Misión
            </h3>
            <p className="text-slate-700 leading-relaxed text-base font-normal">
              {COMPANY_INFO.mission}
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200 text-xs text-slate-500 flex items-center gap-2 font-medium">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Equipos de alto rendimiento para el éxito sostenible</span>
            </div>
          </div>

          {/* Visión Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 hover:shadow-lg transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
              Rumbo Estratégico
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Nuestra Visión
            </h3>
            <p className="text-slate-700 leading-relaxed text-base font-normal">
              {COMPANY_INFO.vision}
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200 text-xs text-slate-500 flex items-center gap-2 font-medium">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span>Transformación organizacional a través del potencial humano</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
