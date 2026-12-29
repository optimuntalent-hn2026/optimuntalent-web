import React, { useState } from 'react';
import { X, Layout, Palette, FileText, CheckCircle2, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';

interface DesignGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignGuideModal: React.FC<DesignGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'wireframe' | 'copywriting' | 'ui-guide' | 'code-summary'>('wireframe');
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  if (!isOpen) return null;

  const colorPalette = [
    { name: 'Teal / Verde Azulado (Reclutamiento)', hex: '#0E8388', usage: 'Sector 1 del logo (Lupa de Headhunting), badges de búsqueda y reclutamiento', role: 'Color Oficial Logo 1' },
    { name: 'Warm Golden Amber (Capacitación)', hex: '#F5A623', usage: 'Sector 2 del logo (Instructor de Capacitación), botones de acción y excelencia', role: 'Color Oficial Logo 2' },
    { name: 'Deep Royal Blue (Desarrollo)', hex: '#1B4965', usage: 'Sector 3 del logo (Gráfico de Crecimiento y Talento), tarjetas y desarrollo', role: 'Color Oficial Logo 3' },
    { name: 'Corporate Deep Navy', hex: '#0A192F', usage: 'Fondos principales, encabezados oscuros, contrastes primarios', role: 'Fondo Institucional' },
    { name: 'Cerulean Gradient Blue', hex: '#0284C7', usage: 'Tipografía de "OPTIMUM" en logotipo oficial y estados activos', role: 'Acento Primario' },
    { name: 'Executive Light Slate', hex: '#F8FAFC', usage: 'Fondo del cuerpo principal, máxima legibilidad y descanso visual', role: 'Neutro Claro' },
    { name: 'Border Slate & Dividers', hex: '#E2E8F0', usage: 'Líneas sutiles de separación, tarjetas en modo claro', role: 'Neutro Borde' },
    { name: 'Charcoal Body Text', hex: '#1E293B', usage: 'Tipografía de lectura prolongada (contraste WCAG AAA)', role: 'Texto Principal' },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white p-6 sm:p-8 flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Entregable de Consultoría Técnica & Estratégica
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Documento de Arquitectura, Copywriting B2B & Guía UI
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Optimum Talent • Reclutamiento, Capacitación & Desarrollo • San Pedro Sula, Honduras
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('wireframe')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'wireframe'
                ? 'border-amber-500 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layout className="w-4 h-4 text-amber-500" />
            <span>1. Estructura & Wireframe UX</span>
          </button>

          <button
            onClick={() => setActiveTab('copywriting')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'copywriting'
                ? 'border-amber-500 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-500" />
            <span>2. Copywriting Persuasivo B2B</span>
          </button>

          <button
            onClick={() => setActiveTab('ui-guide')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'ui-guide'
                ? 'border-amber-500 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Palette className="w-4 h-4 text-amber-500" />
            <span>3. Guía de Estilo Visual (UI)</span>
          </button>

          <button
            onClick={() => setActiveTab('code-summary')}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'code-summary'
                ? 'border-amber-500 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>4. Especificaciones del Código</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto text-slate-700 text-sm leading-relaxed">
          
          {/* TAB 1: WIREFRAME & UX ARCHITECTURE */}
          {activeTab === 'wireframe' && (
            <div className="space-y-6">
              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="text-xl font-bold text-slate-900">
                  Arquitectura de Información & Embudo de Conversión B2B
                </h3>
                <p className="text-xs text-slate-500">
                  Estructura secuencial diseñada para guiar a tomadores de decisiones corporativos desde la empatía diagnóstica hasta la solicitud formal.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">1</span>
                    <span>Header & Navegación Estratégica (Sticky)</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Identidad visual con logotipo oficial de 3 sectores circulares (Reclutamiento en Verde Azulado, Capacitación en Ámbar Dorado y Desarrollo en Azul Marino Profundo), acceso directo a WhatsApp oficial (+504 8790-1466), enlaces a las secciones claves y botón de llamada telefónica.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">2</span>
                    <span>Hero Section de Alta Conversión</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Propuesta de valor clara, credenciales de rigor metodológico (Kirkpatrick, ISO), badges de localización (San Pedro Sula, Cortés, Honduras) y botones CTA dobles.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">3</span>
                    <span>Filosofía Organizacional: ¿Quiénes Somos?, Misión & Visión</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Declaración corporativa oficial destacada con tipografía ejecutiva y tarjetas gemelas de Misión y Visión orientadas a la transformación de organizaciones.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">4</span>
                    <span>Drivers Culturales Interactivos (Los 5 Pilares)</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Navegación interactiva por los 5 principios oficiales (Excelencia, Innovación, Desarrollo Personal, Integridad y Orientación al Cliente) desglosando su impacto en el cliente.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">5</span>
                    <span>Portafolio de los 7 Servicios con Acordeón y Modal Detallado</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Filtros por categoría, desglose interactivo de cada uno de los pasos de trabajo, entregables auditables garantizados y botón directo de cotización.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">6</span>
                    <span>Metodología de Acompañamiento & Sectores Atendidos</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Ciclo de 4 etapas (Diagnóstico, Diseño a la Medida, Implementación, Medición de Impacto & ROI) junto a sectores de la industria hondureña (Banca, Manufactura, Logística, etc.).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">7</span>
                    <span>Herramienta Interactiva de Diagnóstico Rápido de Necesidades</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Cuestionario de 1 clic para que los Gerentes de RRHH identifiquen de inmediato el servicio requerido y coticen con parámetros precargados.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs">8</span>
                    <span>Formulario de Contacto B2B con Dualidad WhatsApp/Email & Redes</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 pl-8">
                    Formulario con validación de roles, empresa y tamaño de plantilla; envío inmediato hacia WhatsApp y correo formal hacia servicioalcliente@optimuntalent.com; enlaces oficiales a LinkedIn, Facebook e Instagram.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COPYWRITING PERSUASIVO B2B */}
          {activeTab === 'copywriting' && (
            <div className="space-y-6">
              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="text-xl font-bold text-slate-900">
                  Estrategia de Copywriting B2B por Perfil de Decisor
                </h3>
                <p className="text-xs text-slate-500">
                  Adaptación del tono de voz corporativo a los intereses financieros, operativos y humanos de los líderes empresariales en Honduras.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-bold uppercase text-amber-600">
                    Para Gerentes de RRHH
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    "Metodología Científica y Cero Improvisación"
                  </h4>
                  <p className="text-xs text-slate-600">
                    Énfasis en herramientas auditables (DNC formal, modelo Kirkpatrick, entrevistas estructuradas por competencias, diccionarios de competencias e instrumentos por nivel). Se reduce su carga operativa y se les entregan herramientas probadas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-bold uppercase text-blue-600">
                    Para Directores Ejecutivos (CEOs)
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    "Continuidad de Negocio & Retención de Know-How"
                  </h4>
                  <p className="text-xs text-slate-600">
                    Enfoque en planes de sucesión, retención de talentos clave, estandarización de procesos para evitar dependencia de personas individuales y construcción de Employer Branding sólido.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-bold uppercase text-emerald-600">
                    Para Dueños de Empresas
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    "Retorno de Inversión y Eficiencia Operativa"
                  </h4>
                  <p className="text-xs text-slate-600">
                    Alineación de descriptores a normas ISO 9001, disminución de costos por mala contratación en headhunting y planes de mejora en clima laboral con impacto directo en productividad.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                <strong className="font-bold block">Tono y Voz de Marca Oficial:</strong>
                <p>
                  Autoridad técnica, proximidad consultiva, ética y discreción ejecutiva. Prohibido el uso de clichés vacíos; cada promesa de servicio está respaldada por su respectivo proceso y entregable.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: UI STYLE GUIDE */}
          {activeTab === 'ui-guide' && (
            <div className="space-y-6">
              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="text-xl font-bold text-slate-900">
                  Guía de Estilo Visual (UI) Corporativa
                </h3>
                <p className="text-xs text-slate-500">
                  Paleta cromática institucional sugerida para Optimum Talent, tipografía y asignación de iconos representativos por servicio.
                </p>
              </div>

              {/* Color Swatches */}
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-3">
                  Paleta Cromática Institucional (Copiar Código Hex)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {colorPalette.map((color) => (
                    <div
                      key={color.hex}
                      className="p-3 rounded-xl border border-slate-200 bg-white hover:shadow-md transition-shadow flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg shadow-inner border border-slate-200 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900">
                            {color.name}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {color.hex} • {color.role}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleCopy(color.hex)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        title="Copiar código HEX"
                      >
                        {copiedColor === color.hex ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">
                  Tipografía Oficial: Plus Jakarta Sans
                </h4>
                <p className="text-xs text-slate-600">
                  Familia sans-serif geométrica contemporánea con excelente legibilidad en pantallas retina, pesos balanceados (ExtraBold para titulares ejecutivos, SemiBold para etiquetas y Regular para textos de lectura continua).
                </p>
              </div>

              {/* Icons per Service */}
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-3">
                  Mapeo de Iconos Representativos por Servicio
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">1. Headhunting</span>
                    <span className="text-amber-600 font-mono font-bold">UserCheck (Búsqueda Directa)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">2. Programas de Formación</span>
                    <span className="text-amber-600 font-mono font-bold">GraduationCap (DNC/Kirkpatrick)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">3. Evaluaciones de Desempeño</span>
                    <span className="text-amber-600 font-mono font-bold">BarChart3 (Métricas OKRs)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">4. Políticas y Procedimientos</span>
                    <span className="text-amber-600 font-mono font-bold">FileSpreadsheet (Estandarización)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">5. Organigrama & Perfiles ISO</span>
                    <span className="text-amber-600 font-mono font-bold">Network (Estructura Jerárquica)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">6. Planes de Carrera & Sucesión</span>
                    <span className="text-amber-600 font-mono font-bold">Compass (Employer Branding)</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-medium text-slate-800">7. Estudio de Clima Laboral</span>
                    <span className="text-amber-600 font-mono font-bold">HeartHandshake (Método Científico)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CODE & IMPLEMENTATION SPECIFICATIONS */}
          {activeTab === 'code-summary' && (
            <div className="space-y-6">
              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="text-xl font-bold text-slate-900">
                  Especificaciones del Código Frontend Completo
                </h3>
                <p className="text-xs text-slate-500">
                  Tecnologías empleadas, arquitectura modular y compatibilidad móvil y de escritorio.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-slate-900">Framework & Librerías:</strong> React 19 + TypeScript con Vite 8 y Tailwind CSS v4 con clases utilitarias directas, sin hojas de estilos externas innecesarias.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-slate-900">Iconografía:</strong> Lucide React para renderizado vectorial nítido en todas las resoluciones.
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-slate-900">Integración Directa con Canales de Contacto:</strong>
                    Generador dinámico de URL para WhatsApp con codificación de mensajes estructurados (nombre, cargo, empresa, servicio y reto). Enlaces directos a los perfiles oficiales de LinkedIn, Facebook, Instagram y teléfono de Honduras (+504 8790-1466 / +504 9572-5840).
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold text-slate-900">Diseño Responsivo:</strong>
                    Mobile & Desktop First con menús desplegables para pantallas táctiles (targets mayores a 44px) y diseño de alta densidad en pantallas de escritorio.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono space-y-1">
                <div className="text-amber-400 font-bold"># Resumen de Archivos y Componentes:</div>
                <div>src/data/companyData.ts &rarr; Datos corporativos oficiales íntegros</div>
                <div>src/components/Navbar.tsx &rarr; Navegación fija con accesos rápidos</div>
                <div>src/components/Hero.tsx &rarr; Hero B2B con valor y credenciales</div>
                <div>src/components/AboutSection.tsx &rarr; Filosofía, Misión y Visión</div>
                <div>src/components/DriversSection.tsx &rarr; Los 5 Drivers Culturales interactivos</div>
                <div>src/components/ServicesSection.tsx &rarr; Los 7 Servicios con procesos desglosados</div>
                <div>src/components/ServiceDetailModal.tsx &rarr; Modal de ficha técnica por servicio</div>
                <div>src/components/ProcessSection.tsx &rarr; Metodología de 4 fases y sectores</div>
                <div>src/components/TalentAssessmentTool.tsx &rarr; Diagnóstico de necesidades de RRHH</div>
                <div>src/components/ContactSection.tsx &rarr; Formulario B2B + WhatsApp + info oficial</div>
                <div>src/components/WhatsAppFloat.tsx &rarr; Botón flotante persistente</div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            Entregable oficial para Optimum Talent • San Pedro Sula, Honduras
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Entendido / Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
