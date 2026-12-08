import React, { useState } from 'react';
import { CULTURAL_DRIVERS } from '../data/companyData';
import { DynamicIcon } from './DynamicIcon';
import { Sparkles, Shield, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const DriversSection: React.FC = () => {
  const [selectedDriver, setSelectedDriver] = useState<number>(1);

  const activeDriver = CULTURAL_DRIVERS.find((d) => d.number === selectedDriver) || CULTURAL_DRIVERS[0];

  return (
    <section id="cultura" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Nuestros Principios Rectores</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Drivers Culturales de <span className="text-amber-400">Optimum Talent</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base max-w-2xl mx-auto font-normal">
            Los cinco pilares que norman nuestras decisiones, garantizan el rigor de nuestros entregables y consolidan alianzas a largo plazo con nuestros clientes corporativos.
          </p>
          <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* 5 Drivers Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
          {CULTURAL_DRIVERS.map((driver) => {
            const isSelected = selectedDriver === driver.number;
            return (
              <button
                key={driver.number}
                onClick={() => setSelectedDriver(driver.number)}
                className={`text-left p-5 rounded-xl transition-all relative border cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800/95 border-amber-400 shadow-lg shadow-amber-500/10 scale-[1.02]'
                    : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/70 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-2xl font-black ${isSelected ? 'text-amber-400' : 'text-slate-500'}`}>
                    0{driver.number}
                  </span>
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-700/60 text-slate-300'}`}>
                    <DynamicIcon name={driver.iconName} className="w-5 h-5" />
                  </div>
                </div>

                <h3 className={`font-bold text-base leading-snug mb-1 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                  {driver.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {driver.tagline}
                </p>

                {isSelected && (
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 border-r border-b border-amber-400 rotate-45 hidden md:block" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Driver Detailed Spotlight Card */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700 p-8 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-400/20">
                <span>Driver Cultural 0{activeDriver.number}</span>
                <span>•</span>
                <span>{activeDriver.title}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {activeDriver.tagline}
              </h3>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {activeDriver.description}
              </p>

              <div className="pt-3 border-t border-slate-700/80">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Valor Concreto para tu Organización:</span>
                </div>
                <p className="text-sm text-slate-300">
                  {activeDriver.clientBenefit}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-900/80 border border-slate-700/80 text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mb-4">
                <DynamicIcon name={activeDriver.iconName} className="w-8 h-8" />
              </div>
              <div className="text-white font-bold text-lg mb-1">
                Garantía Optimum Talent
              </div>
              <div className="text-xs text-slate-400">
                Compromiso ético y profesional en Honduras y toda Centroamérica
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
