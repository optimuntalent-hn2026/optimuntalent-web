import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Logo } from './Logo';
import { ArrowRight, ShieldCheck, MapPin, Sparkles, CheckCircle, MessageCircle, Phone, FileCheck2, Search, GraduationCap, TrendingUp, Coins } from 'lucide-react';

interface HeroProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onRequestQuote }) => {
  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 text-white overflow-hidden">
      {/* Background Decorative Accents with Logo Corporate Colors (Teal, Amber, Deep Blue) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Copywriting Block */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Corporate Triad Badges derived directly from Logo */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-semibold text-slate-300 shadow-inner">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>San Pedro Sula, Cortés • Honduras</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-[11px] font-bold text-teal-300">
                <Search className="w-3 h-3 text-teal-400" />
                <span>Reclutamiento</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-bold text-amber-300">
                <GraduationCap className="w-3 h-3 text-amber-400" />
                <span>Capacitación</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-[11px] font-bold text-sky-300">
                <TrendingUp className="w-3 h-3 text-sky-400" />
                <span>Desarrollo</span>
              </div>
              <a
                href="#consultoria-financiera"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-[11px] font-bold text-emerald-300 transition-all shadow-sm"
              >
                <Coins className="w-3 h-3 text-emerald-400" />
                <span>Espacio Financiero: Personal & Empresas →</span>
              </a>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Transformamos el <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">Potencial Humano</span> en Resultados Estratégicos
            </h1>

            {/* Subtitle B2B Oriented */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              Respaldamos a las <strong className="text-white font-semibold">organizaciones y ejecutivos de RRHH</strong> en la identificación, formación y retención de talento clave. Contamos con soluciones estructuradas basadas en metodologías científicas, acompañamiento y asesoría personalizada de acuerdo a sus necesidades.
            </p>

            {/* Value Checkpoints with Triad Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Headhunting de talento especializado</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Capacitaciones presenciales y virtuales</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Evaluaciones de Desempeño</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Diagnósticos de Clima Laboral y acompañamiento al Plan de Mejora Ambiente Laboral</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base cursor-pointer"
              >
                <span>Solicitar Asesoría / Cotización</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all text-sm sm:text-base cursor-pointer"
              >
                <span>Ver los 7 Servicios</span>
              </button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium text-amber-300 hover:text-white hover:bg-amber-400/10 border border-transparent hover:border-amber-400/20 transition-all text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: +504 8790-1466</span>
              </a>
            </div>
          </div>

          {/* Right Side Visual / Corporate Credential Card Featuring Official Logo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
              
              {/* Official Logo Display Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                <div className="flex items-center">
                  <Logo size="lg" theme="dark" showText={true} showSlogan={true} />
                </div>
                <div className="px-2.5 py-1 bg-amber-500/10 border border-amber-400/30 rounded-lg text-amber-300 text-[11px] font-bold">
                  Honduras
                </div>
              </div>

              {/* Triad Colors Breakdown based on Official Logo */}
              <div className="py-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Pilares de Marca Institucional
                </div>

                {/* Pillar 1: Reclutamiento */}
                <div className="p-3 rounded-xl bg-slate-800/40 border border-teal-500/30 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/15 text-teal-400 flex items-center justify-center shrink-0">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-teal-400">
                      Reclutamiento
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Búsqueda directa, evaluación psicométrica y entrega de terna para cierre de brechas.
                    </p>
                  </div>
                </div>

                {/* Pillar 2: Capacitación */}
                <div className="p-3 rounded-xl bg-slate-800/40 border border-amber-500/30 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-400">
                      Capacitación
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Programas de formación con DNC y evaluación de eficacia con Modelo Kirkpatrick.
                    </p>
                  </div>
                </div>

                {/* Pillar 3: Desarrollo */}
                <div className="p-3 rounded-xl bg-slate-800/40 border border-sky-500/30 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-sky-400">
                      Desarrollo
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Organigramas ISO, perfiles de puesto, planes de sucesión y clima laboral científico.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Footer inside Card */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 shrink-0">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>+504 8790-1466</span>
                </span>
                <span className="text-slate-400 break-all">
                  servicioalcliente@optimuntalent.com
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
