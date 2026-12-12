import React, { useState } from 'react';
import { SERVICES_PORTFOLIO } from '../data/companyData';
import { ServiceItem } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { ServiceDetailModal } from './ServiceDetailModal';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [modalService, setModalService] = useState<ServiceItem | null>(null);

  const categories = [
    { id: 'todos', label: 'Todos los Servicios (7)' },
    { id: 'atraccion', label: 'Atracción de Talento' },
    { id: 'capacitacion', label: 'Capacitación & Desarrollo' },
    { id: 'organizacional', label: 'Estructura & Gestión Organizacional' },
  ];

  const filteredServices = SERVICES_PORTFOLIO.filter((service) => {
    if (selectedCategory === 'todos') return true;
    return service.category === selectedCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedCardId(expandedCardId === id ? null : id);
  };

  const getServiceColor = (serviceId: string) => {
    if (serviceId === 'headhunting') {
      return {
        iconBg: 'bg-slate-900 text-teal-400',
        badge: 'bg-teal-50 text-teal-700 border-teal-200',
        hoverText: 'group-hover:text-teal-600',
        borderHover: 'hover:border-teal-400/60',
        accentText: 'text-teal-600',
        accentBar: 'bg-teal-500',
      };
    }
    if (serviceId === 'training-programs') {
      return {
        iconBg: 'bg-slate-900 text-amber-400',
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        hoverText: 'group-hover:text-amber-600',
        borderHover: 'hover:border-amber-400/60',
        accentText: 'text-amber-600',
        accentBar: 'bg-amber-500',
      };
    }
    return {
      iconBg: 'bg-slate-900 text-sky-400',
      badge: 'bg-sky-50 text-sky-700 border-sky-200',
      hoverText: 'group-hover:text-sky-700',
      borderHover: 'hover:border-sky-400/60',
      accentText: 'text-sky-700',
      accentBar: 'bg-sky-600',
    };
  };

  return (
    <section id="servicios" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-amber-600" />
            <span>Portafolio Corporativo Oficial</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Soluciones Integrales de <span className="text-amber-600">Gestión de Talento</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base max-w-2xl mx-auto font-normal">
            Cada servicio cuenta con un proceso metodológico trazable, entregables tangibles e instrumentos probados para maximizar el desempeño en tu empresa.
          </p>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                  : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => {
            const isExpanded = expandedCardId === service.id;
            const colors = getServiceColor(service.id);

            return (
              <div
                key={service.id}
                className={`rounded-2xl bg-white border border-slate-200 ${colors.borderHover} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group`}
              >
                {/* Card Top Banner / Category Badge */}
                <div className="p-6 pb-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className={`w-12 h-12 shrink-0 rounded-xl ${colors.iconBg} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <DynamicIcon name={service.iconName} className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-right leading-snug ${colors.badge}`}>
                      {service.badge}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    0{index + 1} • {service.categoryLabel}
                  </span>

                  <h3 className={`text-xl font-bold text-slate-900 mb-3 ${colors.hoverText} transition-colors`}>
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                    {service.shortDescription}
                  </p>

                  {/* Highlights Checklist */}
                  <div className="pt-3 border-t border-slate-100 space-y-1.5 mb-4 text-xs text-slate-600">
                    <div className="flex items-center gap-2 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{service.process.length} Fases en el proceso metodológico</span>
                    </div>
                    <div className="flex items-center gap-2 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Entregables formales garantizados</span>
                    </div>
                  </div>

                  {/* Toggle Process Steps Accordion inside Card */}
                  <div className="mt-auto">
                    <button
                      onClick={() => toggleExpand(service.id)}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-amber-600" />
                        {isExpanded ? 'Ocultar Proceso' : `Ver Proceso (${service.process.length} Pasos)`}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Steps View */}
                {isExpanded && (
                  <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200 text-xs space-y-3">
                    <div className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-1">
                      Secuencia Metodológica Oficial:
                    </div>
                    {service.process.map((step) => (
                      <div key={step.stepNumber} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                          {step.stepNumber}
                        </span>
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800">
                            {step.title}
                          </p>
                          <p className="text-slate-500 leading-snug">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Card Action Buttons */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setModalService(service)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer"
                  >
                    <span>Ficha Completa</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForQuote(service.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-sm cursor-pointer"
                  >
                    <span>Cotizar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Service Deep Dive */}
        <ServiceDetailModal
          service={modalService}
          onClose={() => setModalService(null)}
          onSelectForQuote={onSelectServiceForQuote}
        />

      </div>
    </section>
  );
};
