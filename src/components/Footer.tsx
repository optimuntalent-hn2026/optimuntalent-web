import React from 'react';
import { COMPANY_INFO, SERVICES_PORTFOLIO } from '../data/companyData';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { MapPin, Mail, Phone, Linkedin, Facebook, Instagram, MessageCircle, Heart, ArrowUp, Lock } from 'lucide-react';

interface FooterProps {
  onSelectServiceForQuote: (serviceId: string) => void;
  onOpenDesignGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceForQuote, onOpenDesignGuide }) => {
  const { isAdmin, openAdminModal } = useAuth();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Company Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center">
              <Logo size="md" theme="dark" showText={true} showSlogan={true} />
            </div>

            <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
              Firma consultora especializada en identificar, desarrollar y potenciar el talento humano para crear equipos de alto rendimiento que impulsen el crecimiento y éxito sostenible de las organizaciones en Honduras.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600/30 border border-slate-800 hover:border-blue-400 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
              </a>

              <a
                href={COMPANY_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-500/30 border border-slate-800 hover:border-blue-300 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-blue-300" />
              </a>

              <a
                href={COMPANY_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-pink-600/30 border border-slate-800 hover:border-pink-400 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
              </a>

              <a
                href={COMPANY_INFO.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-emerald-600/30 border border-slate-800 hover:border-emerald-400 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Services & Divisions Quick Links (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-2">
                Servicios de Recursos Humanos (7)
              </h4>
              <ul className="space-y-1.5">
                {SERVICES_PORTFOLIO.map((service) => (
                  <li key={service.id}>
                    <button
                      onClick={() => onSelectServiceForQuote(service.id)}
                      className="hover:text-amber-400 transition-colors text-left text-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-amber-400" />
                      <span>{service.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <h4 className="text-emerald-300 font-bold text-xs tracking-wider uppercase mb-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Consultoría Financiera (Espacio Especializado)</span>
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <a
                    href="#consultoria-financiera"
                    className="hover:text-emerald-300 transition-colors text-left text-xs flex items-center gap-1.5 text-slate-300"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    <span>Asesoría Financiera Personal & Familiar</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#consultoria-financiera"
                    className="hover:text-emerald-300 transition-colors text-left text-xs flex items-center gap-1.5 text-slate-300"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    <span>Asesoría Financiera Empresarial & PyMEs</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Corporate Contact (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">
              Contacto y Ubicación
            </h4>

            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-400 transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{COMPANY_INFO.phones[0].display} / {COMPANY_INFO.phones[1].display}</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenDesignGuide}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 underline underline-offset-4 cursor-pointer"
                >
                  Consultar Guía de Estilo Visual UI & Arquitectura UX
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} Optimum Talent. San Pedro Sula, Cortés, Honduras. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">
              Excelencia • Innovación • Crecimiento • Integridad • Orientación al Cliente
            </span>
            <button
              type="button"
              onClick={openAdminModal}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isAdmin
                  ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-600 hover:text-slate-300'
              }`}
              title={isAdmin ? 'Sesión de administrador activa' : 'Administración'}
              aria-label="Acceso administrativo"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
