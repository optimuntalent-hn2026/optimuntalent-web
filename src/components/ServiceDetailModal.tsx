import React from 'react';
import { ServiceItem } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { DynamicIcon } from './DynamicIcon';
import { X, CheckCircle, ArrowRight, MessageCircle, Clock, ShieldCheck, Target, Sparkles } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForQuote: (serviceId: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectForQuote,
}) => {
  if (!service) return null;

  const whatsappMessage = encodeURIComponent(
    `Hola Optimum Talent, estoy interesado en solicitar una propuesta formal para el servicio de: ${service.title}. ¿Podríamos agendar una sesión de diagnóstico?`
  );
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header with Dark Navy Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-xl bg-amber-400/20 text-amber-400 border border-amber-400/30">
              <DynamicIcon name={service.iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {service.categoryLabel}
              </span>
              <div className="text-xs text-slate-300">
                {service.badge}
              </div>
            </div>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            {service.title}
          </h3>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            {service.fullDescription}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-8 text-slate-800">
          
          {/* Target & Business Impact Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                <Target className="w-4 h-4 text-amber-600" />
                <span>¿A quién está dirigido?</span>
              </div>
              <p className="text-sm font-medium text-slate-800">
                {service.targetAudience}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Impacto en el Negocio</span>
              </div>
              <p className="text-sm font-medium text-slate-800">
                {service.businessImpact}
              </p>
            </div>
          </div>

          {/* Detailed Process Step-by-Step */}
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-2">
              <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span>Proceso de Trabajo Detallado ({service.process.length} Pasos)</span>
              </h4>
              <span className="text-xs text-slate-500">Rigor Metodológico Optimum</span>
            </div>

            <div className="space-y-4">
              {service.process.map((step) => (
                <div
                  key={step.stepNumber}
                  className="flex flex-col sm:flex-row sm:items-start gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 font-bold flex items-center justify-center shrink-0 text-sm shadow-sm">
                    {step.stepNumber}
                  </div>
                  <div className="flex-1 space-y-1">
                    <h5 className="font-bold text-slate-900 text-sm sm:text-base">
                      {step.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    {step.deliverable && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 mt-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Entregable: {step.deliverable}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formal Deliverables Checklist */}
          <div>
            <h4 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>Entregables Formales Garantizados</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.deliverables.map((item, index) => (
                <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Methodology Note */}
          {service.methodologyNote && (
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-blue-900">
              <strong className="font-bold">Base Técnica: </strong>
              {service.methodologyNote}
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-slate-500 font-medium text-center sm:text-left">
            San Pedro Sula, Cortés, Honduras • Atención en toda la región
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 text-xs sm:text-sm shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Consultar en WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onSelectForQuote(service.id);
                onClose();
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <span>Solicitar Cotización Formal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
