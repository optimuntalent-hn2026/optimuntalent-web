import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES_PORTFOLIO } from '../data/companyData';
import { ContactFormData } from '../types';
import { VacancyFlyersPanel } from './VacancyFlyersPanel';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Facebook,
  Instagram,
  Building,
  User,
  Briefcase,
  Layers,
  Sparkles,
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

  const buildMessageContent = () => {
    return (
      `*SOLICITUD DE ASESORÍA - OPTIMUM TALENT*\n\n` +
      `*Nombre:* ${formData.fullName || 'No especificado'}\n` +
      `*Cargo:* ${formData.role || 'No especificado'}\n` +
      `*Empresa:* ${formData.companyName || 'No especificada'}\n` +
      `*Correo:* ${formData.email || 'No especificado'}\n` +
      `*Teléfono:* ${formData.phone || 'No especificado'}\n` +
      `*Servicio de Interés:* ${getServiceName()}\n` +
      `*Tamaño de Empresa:* ${formData.companySize} colaboradores\n` +
      `*Detalle / Reto:* ${formData.message || 'Deseo coordinar una llamada de diagnóstico preliminar.'}`
    );
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionMethod('whatsapp');
    setSubmitted(true);
    const text = encodeURIComponent(buildMessageContent());
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
    window.open(url, '_blank');
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionMethod('email');
    setSubmitted(true);
    const subject = encodeURIComponent(`Solicitud de Cotización: ${getServiceName()} - ${formData.companyName || formData.fullName || 'Contacto'}`);
    const body = encodeURIComponent(buildMessageContent());
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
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
                    Teléfonos / WhatsApp Oficiales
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

            {/* Candidate / Job Seeker Box */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/95 via-slate-800/85 to-slate-900 border border-teal-500/30 p-6 shadow-lg relative overflow-hidden">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">
                <Briefcase className="w-4 h-4" />
                <span>Oportunidades Laborales</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">
                ¿Te encuentras en búsqueda de empleo?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Conoce nuestras vacantes disponibles y envía tu hoja de vida a nuestra línea principal de WhatsApp o correo electrónico.
              </p>

              {/* Vacancy Flyers Gallery & Upload/Edit Manager */}
              <VacancyFlyersPanel />

              <div className="space-y-2.5">
                <a
                  href="https://wa.me/50487901466?text=Hola%20Optimum%20Talent,%20deseo%20enviar%20mi%20hoja%20de%20vida%20para%20sus%20vacantes%20disponibles."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-teal-500/30 hover:border-teal-400 transition-all text-white group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] text-slate-400 font-medium">Línea Principal WhatsApp</div>
                      <div className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors">+504 8790-1466</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-400 group-hover:translate-x-0.5 transition-transform shrink-0">
                    Enviar CV →
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=Env%C3%ADo%20de%20Hoja%20de%20Vida%20-%20Optimum%20Talent&body=Hola%20equipo%20de%20Optimum%20Talent,%20adjunto%20mi%20hoja%20de%20vida%20para%20las%20vacantes%20disponibles.`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-700 hover:border-amber-400/50 transition-all text-white group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-[11px] text-slate-400 font-medium">Correo Electrónico</div>
                      <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">{COMPANY_INFO.email}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform shrink-0">
                    Enviar CV →
                  </span>
                </a>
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

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <strong className="font-bold block">¡Solicitud Procesada Exitosamente!</strong>
                    Se ha abierto tu canal de comunicación preferido ({submissionMethod === 'whatsapp' ? 'WhatsApp' : 'Correo Electrónico'}). Si no se abrió automáticamente, puedes contactarnos al +504 8790-1466.
                  </div>
                </div>
              )}

              <form className="space-y-4">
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
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md shadow-amber-500/20 text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>Enviar a WhatsApp (+504)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-slate-700" />
                    <span>Enviar por Correo Formal</span>
                  </button>
                </div>

                <div className="text-center pt-2">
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
