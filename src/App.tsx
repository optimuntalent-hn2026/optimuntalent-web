import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { DriversSection } from './components/DriversSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { TalentAssessmentTool } from './components/TalentAssessmentTool';
import { FinancialConsultingSection } from './components/FinancialConsultingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { DesignGuideModal } from './components/DesignGuideModal';
import { AuthProvider } from './context/AuthContext';
import { AdminAuthModal } from './components/AdminAuthModal';

export default function App() {
  const [isDesignGuideOpen, setIsDesignGuideOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  const handleSelectServiceForQuote = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreServices = () => {
    const servicesSection = document.getElementById('servicios');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuote = () => {
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-slate-950">
      {/* Sticky Header & Navigation */}
      <Navbar
        onOpenDesignGuide={() => setIsDesignGuideOpen(true)}
        onSelectServiceForQuote={handleSelectServiceForQuote}
      />

      {/* Main Page Content Flow */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero
          onExploreServices={handleExploreServices}
          onRequestQuote={handleRequestQuote}
        />

        {/* 2. ¿Quiénes Somos?, Misión & Visión */}
        <AboutSection />

        {/* 3. Drivers Culturales (Los 5 Pilares) */}
        <DriversSection />

        {/* 4. Portafolio de los 7 Servicios Interactivos */}
        <ServicesSection
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />

        {/* 5. Metodología de Acompañamiento & Sectores */}
        <ProcessSection
          onRequestQuote={handleRequestQuote}
        />

        {/* 6. Diagnóstico Rápido de Necesidades de Talento */}
        <TalentAssessmentTool
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />

        {/* 7. División Especializada: Consultoría Financiera (Personal & Empresarial) */}
        <FinancialConsultingSection
          onQuoteRequested={(track) => {
            const serviceId = track === 'personal' ? 'consultoria-financiera-personal' : 'consultoria-financiera-empresarial';
            setPreselectedServiceId(serviceId);
          }}
        />

        {/* 8. Sección de Contacto Oficial B2B & Redes */}
        <ContactSection
          preselectedServiceId={preselectedServiceId}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        onSelectServiceForQuote={handleSelectServiceForQuote}
        onOpenDesignGuide={() => setIsDesignGuideOpen(true)}
      />

      {/* Persistent Floating WhatsApp Channel */}
      <WhatsAppFloat />

      {/* Modal: Guía de Estilo Visual UI & Arquitectura Wireframe UX */}
      <DesignGuideModal
        isOpen={isDesignGuideOpen}
        onClose={() => setIsDesignGuideOpen(false)}
      />

      {/* Modal: Acceso Administrador (oculto para el público general) */}
      <AdminAuthModal />
      </div>
    </AuthProvider>
  );
}
