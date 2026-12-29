import React, { useState, useEffect, useRef } from 'react';
import { COMPANY_INFO, SERVICES_PORTFOLIO } from '../data/companyData';
import { ContactFormData } from '../types';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Linkedin,
  Facebook,
  Instagram,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';

interface ContactSectionProps {
  preselectedServiceId?: string | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedServiceId }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    role: '',
    companyName: '',
    email: '',
    phone: '',
    serviceOfInterest: preselectedServiceId || 'headhunting',
    companySize: '26-100',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submissionMethod, setSubmissionMethod] = useState<'whatsapp' | 'email' | 'form'>('form');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setFormData((prev) => ({
        ...prev,
        serviceOfInterest: preselectedServiceId,
      }));
    }
  }, [preselectedServiceId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
  };

  const getServiceName = () => {
    if (formData.serviceOfInterest === 'consultoria-financiera-personal') {
      return 'Consultoría Financiera Personal & Familiar';
    }
    if (formData.serviceOfInterest === 'consultoria-financiera-empresarial') {
      return 'Consultoría Financiera Empresarial & PyMEs';
    }
    const found = SERVICES_PORTFOLIO.find((s) => s.id === formData.serviceOfInterest);
    return found ? found.title : formData.serviceOfInterest;
  };

  const buildWhatsAppMessage = () => {
    return (
      `*SOLICITUD DE COTIZACIÓN - OPTIMUM TALENT*\n\n` +
      `*Nombre:* ${formData.fullName.trim() || 'No especificado'}\n` +
      `*Cargo:* ${formData.role.trim() || 'No especificado'}\n` +
      `*Empresa:* ${formData.companyName.trim() || 'No especificada'}\n` +
      `*Correo:* ${formData.email.trim() || 'No especificado'}\n` +
      `*Teléfono:* ${formData.phone.trim() || 'No especificado'}\n` +
      `*Servicio de Interés:* ${getServiceName()}\n` +
      `*Tamaño de Empresa:* ${formData.companySize} colaboradores\n` +
      `*Detalle / Reto:* ${formData.message.trim() || 'Deseo coordinar una llamada de diagnóstico preliminar.'}`
    );
  };

  const buildEmailMessage = () => {
    return (
      `SOLICITUD DE COTIZACIÓN - OPTIMUM TALENT\n\n` +
      `Nombre: ${formData.fullName.trim() || 'No especificado'}\n` +
      `Cargo: ${formData.role.trim() || 'No especificado'}\n` +
      `Empresa: ${formData.companyName.trim() || 'No especificada'}\n` +
      `Correo: ${formData.email.trim() || 'No especificado'}\n` +
      `Teléfono: ${formData.phone.trim() || 'No especificado'}\n` +
      `Servicio de Interés: ${getServiceName()}\n` +
      `Tamaño de Empresa: ${formData.companySize} colaboradores\n` +
      `Detalle / Reto: ${formData.message.trim() || 'Deseo coordinar una llamada de diagnóstico preliminar.'}`
    );
  };

  const emailSubject = `Solicitud de Cotización: ${getServiceName()} - ${formData.companyName.trim() || formData.fullName.trim() || 'Contacto'}`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(buildEmailMessage())}`;
  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(COMPANY_INFO.email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(buildEmailMessage())}`;

  const validateForm = () => {
    if (
      !formData.fullName.trim() ||
      !formData.role.trim() ||
      !formData.companyName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      formRef.current?.reportValidity();
      setValidationError('Por favor completa todos los campos obligatorios marcados con (*) antes de enviar tu solicitud.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      formRef.current?.reportValidity();
      setValidationError('Ingresa una dirección de correo electrónico válida.');
      return false;
    }

    setValidationError(null);
    return true;
  };

  const handleLinkSubmit = (
    e: React.MouseEvent<HTMLAnchorElement>,
    method: 'whatsapp' | 'email'
  ) => {
    if (!validateForm()) {
      e.preventDefault();
      return;
    }
    setSubmissionMethod(method);
    setSubmitted(true);
    setCopiedMessage(false);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildEmailMessage());
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 3000);
    } catch {
      setCopiedMessage(false);
    }
  };

  return (
    <section id="contacto" className="py-24 bg-slate-900 text-white relative">
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <MessageCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Atención Personalizada</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Iniciemos una Alianza Estratégica con <span className="text-amber-400">Optimum Talent</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base max-w-2xl mx-auto font-normal">
            Conoce cómo nuestras soluciones en Reclutamiento, Capacitación y Desarrollo impulsarán la rentabilidad y eficiencia de tu organización en San Pedro Sula y Centroamérica.
          </p>
          <div className="w-16 h-1 bg-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Official Contact Info & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl bg-slate-800/80 border border-slate-700/80 p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-4">
                Información Corporativa Oficial
              </h3>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Sede Operativa
                  </div>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {COMPANY_INFO.location}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 shrink-0 mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Correo Electrónico
                  </div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-semibold text-amber-400 hover:underline mt-0.5 block"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <span className="text-[11px] text-slate-400">
                    Respuesta formal garantizada en menos de 24 horas hábiles.
                  </span>
                </div>
              </div>

              {/* Phones & WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-amber-400/10 text-amber-400 shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Teléfono / WhatsApp Oficial
                  </div>
                  <div className="space-y-1 mt-1">
                    {COMPANY_INFO.phones.map((phone, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <a
                          href={`tel:${phone.raw}`}
                          className="text-sm font-semibold text-white hover:text-amber-400 transition-colors"
                        >
                          {phone.display}
                        </a>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                          {phone.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct Link Button */}
              <div className="pt-2">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-sm shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>WhatsApp Directo (+504 8790-1466)</span>
                </a>
              </div>

              {/* Official Social Media Links */}
              <div className="pt-4 border-t border-slate-700">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Canales y Redes Sociales Oficiales:
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={COMPANY_INFO.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-700/50 hover:bg-blue-600/30 border border-slate-600 hover:border-blue-400 transition-all text-slate-200 hover:text-white group"
                  >
                    <Linkedin className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-semibold mt-1">LinkedIn</span>
                  </a>

                  <a
                    href={COMPANY_INFO.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-700/50 hover:bg-blue-500/30 border border-slate-600 hover:border-blue-300 transition-all text-slate-200 hover:text-white group"
                  >
                    <Facebook className="w-5 h-5 text-blue-300 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-semibold mt-1">Facebook</span>
                  </a>

                  <a
                    href={COMPANY_INFO.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-700/50 hover:bg-pink-600/30 border border-slate-600 hover:border-pink-400 transition-all text-slate-200 hover:text-white group"
                  >
                    <Instagram className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-semibold mt-1">Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive B2B Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-slate-900 p-8 sm:p-10 shadow-2xl border border-slate-200">
              
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 block mb-1">
                  Formulario Directo de Cotización
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  Solicita una Sesión de Diagnóstico
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Completa los datos de tu empresa. Puedes enviarnos los detalles directamente por WhatsApp o por correo electrónico.
                </p>
              </div>

              {validationError && (
                <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 flex items-start gap-2.5 text-xs sm:text-sm">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{validationError}</span>
                </div>
              )}

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm leading-relaxed">
                      <strong className="font-bold block">¡Solicitud lista para enviar!</strong>
                      {submissionMethod === 'whatsapp' ? (
                        <>
                          Se preparó tu mensaje para <strong>WhatsApp (+504 8790-1466)</strong>. Si no se abrió automáticamente, usa los accesos directos:
                        </>
                      ) : (
                        <>
                          Se preparó tu correo para <strong>{COMPANY_INFO.email}</strong>. Si no tienes un programa de correo predeterminado, puedes abrirlo en Gmail o copiar el mensaje:
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pl-8">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Abrir WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <a
                      href={gmailWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-amber-400" />
                      <span>Enviar por Gmail</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopyMessage()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-600" />
                          <span>Copiar mensaje</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <form ref={formRef} onSubmit={(e) => e.preventDefault()} className="space-y-4">
                {/* Full Name & Role */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Nombre Completo *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Ej. Lic. Carlos Mendoza"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Cargo en la Empresa *
                    </label>
                    <input
                      type="text"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="Ej. Gerente de RRHH / Director"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Company & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Empresa / Organización *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Ej. Corporación Industrial S.A."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Correo Corporativo *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ejemplo@empresa.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone & Company Size */}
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
                      onChange={handleChange}
                      placeholder="+504 9999-9999"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Número de Colaboradores
                    </label>
                    <select
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none bg-white transition-all"
                    >
                      <option value="1-25">1 a 25 colaboradores</option>
                      <option value="26-100">26 a 100 colaboradores</option>
                      <option value="101-500">101 a 500 colaboradores</option>
                      <option value="+500">Más de 500 colaboradores</option>
                    </select>
                  </div>
                </div>

                {/* Service of Interest Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Servicio de Interés Principal *
                  </label>
                  <select
                    name="serviceOfInterest"
                    value={formData.serviceOfInterest}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none bg-white font-medium transition-all"
                  >
                    <optgroup label="💼 Servicios de Talento Humano (RH)">
                      {SERVICES_PORTFOLIO.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title} ({s.categoryLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="💰 División de Consultoría Financiera">
                      <option value="consultoria-financiera-personal">
                        Consultoría Financiera Personal & Familiar
                      </option>
                      <option value="consultoria-financiera-empresarial">
                        Consultoría Financiera Empresarial & PyMEs
                      </option>
                    </optgroup>
                  </select>
                </div>

                {/* Specific Message / Bottleneck */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Describe tu necesidad o reto actual
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos brevemente qué puestos necesitas reclutar, qué temas capacitar o qué procesos organizacionales requieres estructurar..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 text-sm outline-none transition-all resize-none"
                  />
                </div>

                {/* Dual Submit Options */}
                <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleLinkSubmit(e, 'whatsapp')}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-500/20 text-xs sm:text-sm transition-all text-center cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950 shrink-0" />
                    <span>Enviar por WhatsApp (+504 8790-1466)</span>
                  </a>

                  <a
                    href={mailtoUrl}
                    onClick={(e) => handleLinkSubmit(e, 'email')}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs sm:text-sm transition-all text-center cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-slate-700 shrink-0" />
                    <span>Enviar por Correo Formal</span>
                  </a>
                </div>

                <div className="text-center pt-1">
                  <p className="text-[11px] text-slate-500">
                    Envío directo a <strong className="text-slate-700">+504 8790-1466</strong> o <strong className="text-slate-700">{COMPANY_INFO.email}</strong>
                  </p>
                </div>

                <div className="text-center pt-1">
                  <span className="text-[11px] text-slate-400">
                    Confidencialidad absoluta garantizada bajo nuestros drivers de Integridad y Transparencia.
                  </span>
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
