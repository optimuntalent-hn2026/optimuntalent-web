import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Logo } from './Logo';
import { MessageCircle, Phone, Menu, X, FileText, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenDesignGuide: () => void;
  onSelectServiceForQuote?: (serviceId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDesignGuide }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Quiénes Somos', href: '#quienes-somos' },
    { label: 'Cultura & Drivers', href: '#cultura' },
    { label: 'Servicios RH', href: '#servicios' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Diagnóstico', href: '#diagnostico' },
    { label: 'Finanzas', href: '#consultoria-financiera', highlight: true, badge: 'Nuevo' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-slate-950/20 border-b border-slate-800/80 py-3'
          : 'bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Slogan Oficial */}
          <a href="#" className="flex items-center group transition-transform hover:scale-[1.01]">
            <Logo size="md" theme="dark" showText={true} showSlogan={true} />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  link.highlight
                    ? 'text-emerald-300 hover:text-white bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 shadow-sm'
                    : 'text-slate-200 hover:text-amber-400 hover:bg-slate-800/60'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 leading-none">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Design & Architecture Guide Button */}
            <button
              onClick={onOpenDesignGuide}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 rounded-lg transition-all"
              title="Ver Guía de Estilo UI, Arquitectura y Wireframe UX"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Guía de Estilo &</span> Arquitectura UX
            </button>

            {/* Direct WhatsApp CTA */}
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow-sm shadow-amber-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>WhatsApp Directo</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenDesignGuide}
              className="p-2 text-amber-400 hover:text-white bg-slate-800/80 rounded-lg border border-slate-700"
              title="Guía UI & UX"
            >
              <FileText className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 mt-3 space-y-2 shadow-2xl">
          <div className="text-xs text-slate-400 font-semibold uppercase px-3 pb-2 border-b border-slate-800">
            Navegación Corporativa
          </div>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                link.highlight
                  ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/30'
                  : 'text-slate-200 hover:text-amber-400 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950">
                    {link.badge}
                  </span>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
          ))}

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{COMPANY_INFO.phones[0].display}</span>
            </a>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-md transition-all text-center"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Chatear por WhatsApp (+504 8790-1466)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
