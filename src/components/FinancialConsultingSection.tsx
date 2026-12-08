import React, { useState } from 'react';
import {
  FINANCIAL_SERVICES_DATA,
  FinancialServiceTrack,
} from '../data/financialConsultingData';
import { COMPANY_INFO } from '../data/companyData';
import {
  Coins,
  Building2,
  User,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Mail,
  ArrowRight,
  Phone,
  FileSpreadsheet,
  Clock,
} from 'lucide-react';

interface FinancialConsultingSectionProps {
  onQuoteRequested?: (track: 'personal' | 'empresarial') => void;
}

export const FinancialConsultingSection: React.FC<FinancialConsultingSectionProps> = ({
  onQuoteRequested,
}) => {
  const [activeTrack, setActiveTrack] = useState<'personal' | 'empresarial'>('personal');

  // Direct Solicitation Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'San Pedro Sula, Honduras',
    clientType: 'personal' as 'personal' | 'empresarial',
    companyName: '',
    focusArea: FINANCIAL_SERVICES_DATA.personal.consultationFocusOptions[0],
    modality: 'Capacitaciones virtuales',
    notes: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionType, setSubmissionType] = useState<'whatsapp' | 'email'>('whatsapp');

  const currentData: FinancialServiceTrack = FINANCIAL_SERVICES_DATA[activeTrack];

  // Update form client type when active track changes
  const handleTrackChange = (track: 'personal' | 'empresarial') => {
    setActiveTrack(track);
    setFormData((prev) => ({
      ...prev,
      clientType: track,
      focusArea: FINANCIAL_SERVICES_DATA[track].consultationFocusOptions[0],
    }));
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppMessage = () => {
    const trackLabel = formData.clientType === 'personal' ? 'Personal & Familiar' : 'Empresarial & PyME';
    return (
      `*SOLICITUD DE CONSULTORÍA FINANCIERA - OPTIMUM TALENT*\n\n` +
      `*Tipo de Consultoría:* ${trackLabel}\n` +
      `*Nombre:* ${formData.fullName || 'No especificado'}\n` +
      `${formData.clientType === 'empresarial' && formData.companyName ? `*Empresa:* ${formData.companyName}\n` : ''}` +
      `*Teléfono:* ${formData.phone || 'No especificado'}\n` +
      `*Correo:* ${formData.email || 'No especificado'}\n` +
      `*Ciudad / Ubicación:* ${formData.city}\n` +
      `*Área de Enfoque Prioritaria:* ${formData.focusArea}\n` +
      `*Modalidad Preferida:* ${formData.modality}\n` +
      `*Detalles Adicionales:* ${formData.notes || 'Deseo coordinar una sesión de diagnóstico preliminar.'}`
    );
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionType('whatsapp');
    setFormSubmitted(true);
    const text = encodeURIComponent(generateWhatsAppMessage());
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
    window.open(url, '_blank');
    if (onQuoteRequested) onQuoteRequested(formData.clientType);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionType('email');
    setFormSubmitted(true);
    const subject = encodeURIComponent(
      `Solicitud de Consultoría Financiera (${formData.clientType === 'personal' ? 'Personal' : 'Empresarial'}) - ${formData.fullName || 'Cliente'}`
    );
    const body = encodeURIComponent(generateWhatsAppMessage());
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    if (onQuoteRequested) onQuoteRequested(formData.clientType);
  };



  return (
    <section
      id="consultoria-financiera"
      className="relative py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden border-t-2 border-amber-500/30"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Explicitly highlights independence from HR */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-amber-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-300 uppercase tracking-widest mb-4 shadow-sm">
            <Coins className="w-4 h-4 text-emerald-400" />
            <span>División Especializada Independiente</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Consultoría Financiera{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400">
              Personal & para Empresas
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            En un espacio exclusivo y diferenciado de nuestros servicios de Talento Humano, brindamos
            asesoría financiera estratégica e integral para ordenar, proteger y potenciar tu dinero, ya sea tu
            patrimonio familiar o la rentabilidad y flujo de caja de tu empresa.
          </p>
        </div>

        {/* Dual Track Switcher Banner */}
        <div className="max-w-2xl mx-auto mb-10 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-xl backdrop-blur-md">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleTrackChange('personal')}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTrack === 'personal'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/40 border border-emerald-400/40 scale-[1.01]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Consultoría Personal & Familiar</span>
            </button>

            <button
              onClick={() => handleTrackChange('empresarial')}
              className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTrack === 'empresarial'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-950/40 border border-amber-300/40 scale-[1.01]'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Consultoría Empresarial & PyMEs</span>
            </button>
          </div>
        </div>

        {/* Track Hero Banner Card */}
        <div
          className={`rounded-3xl p-8 sm:p-10 mb-12 border relative overflow-hidden transition-all duration-300 ${
            activeTrack === 'personal'
              ? 'bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/30 border-emerald-500/30 shadow-2xl shadow-emerald-950/20'
              : 'bg-gradient-to-br from-slate-900 via-slate-900/95 to-amber-950/30 border-amber-500/30 shadow-2xl shadow-amber-950/20'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                    activeTrack === 'personal'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {currentData.badge}
                </span>
                <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  Confidencialidad Absoluta & Rigor Metodológico
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {currentData.title}
              </h3>
              <p
                className={`text-sm sm:text-base font-semibold ${
                  activeTrack === 'personal' ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {currentData.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                {currentData.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                {currentData.modalities.map((modality, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300"
                  >
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{modality}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Button Box in Hero */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <a
                href="#solicitar-consultoria"
                className={`w-full py-4 px-6 rounded-xl font-bold text-sm text-center transition-all flex items-center justify-center gap-2 shadow-lg ${
                  activeTrack === 'personal'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-400 hover:to-teal-400 shadow-emerald-500/20'
                    : 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-amber-500/20'
                }`}
              >
                <span>Solicitar Asesoría Financiera</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>


        {/* MAIN SOLICITATION FORM: Solicitar Asesoría Financiera */}
        <div
          id="solicitar-consultoria"
          className="rounded-3xl bg-slate-900/95 border border-slate-700/80 p-8 sm:p-12 shadow-2xl relative overflow-hidden mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Why Optimum Talent for Financial Advisory */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                  Espacio Dedicado • Consultoría Financiera
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Solicita tu Sesión de Diagnóstico Financiero
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  Completa el siguiente formulario para coordinar tu primera sesión informativa y
                  recibir una propuesta técnica adaptada a tu situación personal o corporativa.
                </p>
              </div>

              {/* Security & Confidentiality Seals */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white font-bold block mb-0.5">
                      Confidencialidad Garantizada (Acuerdo NDA)
                    </strong>
                    <span className="text-slate-400">
                      Tus números, estados de cuenta y datos patrimoniales son tratados con estricta
                      reserva profesional.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80">
                  <FileSpreadsheet className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white font-bold block mb-0.5">
                      Plantillas y Modelos Exclusivos Incluidos
                    </strong>
                    <span className="text-slate-400">
                      Entregamos herramientas en Excel y Google Sheets listas para usar desde la
                      primera sesión.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80">
                  <Clock className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-white font-bold block mb-0.5">
                      Atención Inmediata
                    </strong>
                    <span className="text-slate-400">
                      Respuesta en menos de 24 horas hábiles vía WhatsApp o correo electrónico.
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Phone Assistance */}
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">
                    ¿Prefieres contactarnos por llamada?
                  </span>
                  <a
                    href={`tel:${COMPANY_INFO.phones[0].raw}`}
                    className="text-xs sm:text-sm font-bold text-amber-300 hover:underline"
                  >
                    {COMPANY_INFO.phones[0].display}
                  </a>
                </div>
                <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
              {formSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="font-bold block">¡Solicitud Generada con Éxito!</strong>
                    Hemos abierto tu canal seleccionado ({submissionType === 'whatsapp' ? 'WhatsApp' : 'Correo Electrónico'}). Si no se ejecutó automáticamente, puedes escribirnos directamente a nuestra línea oficial +504 8790-1466.
                  </div>
                </div>
              )}

              <form className="space-y-4">
                {/* Track Selector within Form */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                    Modalidad de Consultoría Financiera *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          clientType: 'personal',
                          focusArea: FINANCIAL_SERVICES_DATA.personal.consultationFocusOptions[0],
                        }));
                        setActiveTrack('personal');
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                        formData.clientType === 'personal'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Finanzas Personales</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          clientType: 'empresarial',
                          focusArea: FINANCIAL_SERVICES_DATA.empresarial.consultationFocusOptions[0],
                        }));
                        setActiveTrack('empresarial');
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                        formData.clientType === 'empresarial'
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Finanzas Empresariales</span>
                    </button>
                  </div>
                </div>

                {/* Name & Company (if empresarial) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleFormChange}
                      placeholder="Ej. Ing. Roberto Paz"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      {formData.clientType === 'empresarial'
                        ? 'Nombre de la Empresa *'
                        : 'Ocupación / Profesión'}
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleFormChange}
                      placeholder={
                        formData.clientType === 'empresarial'
                          ? 'Ej. Distribuidora del Norte'
                          : 'Ej. Consultor / Médico / Gerente'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      placeholder="+504 9999-9999"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="nombre@ejemplo.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* City & Modality */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Ciudad / Ubicación
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleFormChange}
                      placeholder="San Pedro Sula, Tegucigalpa, etc."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Modalidad de Asesoría
                    </label>
                    <select
                      name="modality"
                      value={formData.modality}
                      onChange={handleFormChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none bg-white transition-all"
                    >
                      <option value="Capacitaciones virtuales">Capacitaciones virtuales</option>
                      <option value="Sesiones y acompañamiento trimestral">Sesiones y acompañamiento trimestral</option>
                      <option value="Presencial (San Pedro Sula)">Presencial (San Pedro Sula)</option>
                      <option value="Híbrido (Según disponibilidad)">Híbrido (Según disponibilidad)</option>
                    </select>
                  </div>
                </div>

                {/* Focus Area */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Área Principal de Enfoque o Reto Financiero *
                  </label>
                  <select
                    name="focusArea"
                    value={formData.focusArea}
                    onChange={handleFormChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none bg-white font-medium transition-all"
                  >
                    {FINANCIAL_SERVICES_DATA[formData.clientType].consultationFocusOptions.map(
                      (opt, idx) => (
                        <option key={idx} value={opt}>
                          {opt}
                        </option>
                      )
                    )}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Describe brevemente tu situación o meta
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleFormChange}
                    placeholder="Cuéntanos sobre tus retos actuales, volumen aproximado de deudas o si necesitas ordenar el flujo de caja de tu empresa..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar por WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
                  >
                    <Mail className="w-4 h-4 text-amber-400" />
                    <span>Enviar por Correo</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
