import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { VacancyFlyersPanel } from './VacancyFlyersPanel';
import { Briefcase, MessageCircle, Mail } from 'lucide-react';

export const JobOpportunitiesBlock: React.FC = () => {
  return (
    <div
      id="oportunidades-laborales"
      className="mb-20 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-teal-500/35 p-6 sm:p-8 lg:p-10 shadow-xl text-white relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Oportunidades Laborales</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            ¿Te encuentras en búsqueda de empleo?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
            Conoce nuestras vacantes disponibles y envía tu hoja de vida a nuestra línea principal de WhatsApp o correo electrónico.
          </p>
        </div>
      </div>

      {/* Vacancy Flyers Gallery & Upload/Edit Manager */}
      <VacancyFlyersPanel />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <a
          href="https://wa.me/50487901466?text=Hola%20Optimum%20Talent,%20deseo%20enviar%20mi%20hoja%20de%20vida%20para%20sus%20vacantes%20disponibles."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-teal-500/30 hover:border-teal-400 transition-all text-white group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[11px] text-slate-400 font-medium">Línea Principal WhatsApp</div>
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-teal-300 transition-colors">
                +504 8790-1466
              </div>
            </div>
          </div>
          <span className="text-xs font-semibold text-teal-400 group-hover:translate-x-0.5 transition-transform shrink-0">
            Enviar CV →
          </span>
        </a>

        <a
          href={`mailto:${COMPANY_INFO.email}?subject=Env%C3%ADo%20de%20Hoja%20de%20Vida%20-%20Optimum%20Talent&body=Hola%20equipo%20de%20Optimum%20Talent,%20adjunto%20mi%20hoja%20de%20vida%20para%20las%20vacantes%20disponibles.`}
          className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-slate-700 hover:border-amber-400/50 transition-all text-white group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[11px] text-slate-400 font-medium">Correo Electrónico</div>
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                {COMPANY_INFO.email}
              </div>
            </div>
          </div>
          <span className="text-xs font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform shrink-0">
            Enviar CV →
          </span>
        </a>
      </div>
    </div>
  );
};
