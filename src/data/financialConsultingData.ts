export interface FinancialModule {
  title: string;
  description: string;
  iconName: string;
  deliverable: string;
}

export interface FinancialServiceTrack {
  id: 'personal' | 'empresarial';
  type: 'personal' | 'empresarial';
  title: string;
  badge: string;
  tagline: string;
  description: string;
  targetAudience: string;
  painPoints: string[];
  keyBenefits: string[];
  modules: FinancialModule[];
  deliverables: string[];
  modalities: string[];
  consultationFocusOptions: string[];
}

export const FINANCIAL_SERVICES_DATA: Record<'personal' | 'empresarial', FinancialServiceTrack> = {
  personal: {
    id: 'personal',
    type: 'personal',
    title: 'Consultoría Financiera Personal & Familiar',
    badge: 'Individuos & Familias',
    tagline: 'Orden, paz mental y construcción de patrimonio sostenible',
    description: 'Acompañamiento especializado 1 a 1 diseñado para ordenar tus ingresos, erradicar deudas tóxicas, crear hábitos financieros de alto impacto y construir un plan patrimonial a la medida de tus metas familiares.',
    targetAudience: 'Profesionales, ejecutivos, emprendedores independientes y familias que buscan optimizar su dinero, salir de deudas y planificar su retiro e inversiones.',
    painPoints: [
      'Estrés o ansiedad por el descontrol del dinero a fin de mes.',
      'Endeudamiento acumulado en tarjetas de crédito o préstamos personales con altas tasas de interés.',
      'Falta de un fondo de emergencia que proteja ante imprevistos médicos o laborales.',
      'Incertidumbre sobre cómo comenzar a invertir o planificar la jubilación de forma segura.',
      'Desalineación financiera en pareja o falta de metas económicas claras.'
    ],
    keyBenefits: [
      'Claridad absoluta de tus ingresos, gastos reales y patrimonio neto real.',
      'Estrategia acelerada para liquidar deudas reduciendo el pago de intereses.',
      'Presupuesto mensual práctico, automatizado y sostenible sin privarte de calidad de vida.',
      'Fondo de tranquilidad de 3 a 6 meses de gastos respaldado.',
      'Hoja de ruta personalizada para ahorro, adquisición de vivienda e inversión.'
    ],
    modules: [
      {
        title: 'Diagnóstico Patrimonial & Radiografía de Flujo',
        description: 'Análisis detallado de tu situación actual: ingresos netos, compromisos fijos, fugas de dinero (gastos hormiga/vampiro) y cálculo de tu patrimonio neto real.',
        iconName: 'PieChart',
        deliverable: 'Informe de Diagnóstico Patrimonial con semáforo de salud financiera.'
      },
      {
        title: 'Plan Táctico de Eliminación y Reestructuración de Deudas',
        description: 'Diseño de un plan matemático (Método Bola de Nieve / Avalancha) y asesoría en renegociación o consolidación de pasivos con instituciones financieras.',
        iconName: 'TrendingDown',
        deliverable: 'Cronograma exacto de pagos libres de deuda con fecha estimada de libertad financiera.'
      },
      {
        title: 'Presupuesto Inteligente y Fondo de Reserva',
        description: 'Estructuración de un sistema de administración del dinero basado en porcentajes realistas (50/30/20 adaptado) y creación de tu fondo de emergencia blindado.',
        iconName: 'Shield',
        deliverable: 'Plantilla interactiva personalizada de Presupuesto Mensual y Flujo de Caja Personal.'
      },
      {
        title: 'Estrategia de Metas Patrimoniales e Inversión',
        description: 'Planificación para compras importantes (casa propia, vehículos, educación de los hijos) y principios de inversión segura de acuerdo a tu perfil de riesgo.',
        iconName: 'Target',
        deliverable: 'Plan de Metas Financieras a Corto, Mediano y Largo Plazo.'
      },
      {
        title: 'Sesiones de Acompañamiento y Mentoría 1 a 1',
        description: 'Espacio de consultoría confidencial con un especialista financiero para resolver dudas específicas y ajustar la estrategia ante cualquier cambio de vida.',
        iconName: 'UserCheck',
        deliverable: 'Minutas de acuerdos, tareas de avance y seguimiento quincenal/mensual.'
      }
    ],
    deliverables: [
      'Diagnóstico financiero y balance personal completo',
      'Plantilla interactiva automatizada de presupuesto y control de gastos',
      'Plan de desendeudamiento paso a paso con fechas meta',
      'Estrategia de ahorro e inversión para metas patrimoniales',
      'Sesiones virtuales o presenciales de consultoría 1 a 1 con asesor senior'
    ],
    modalities: ['Capacitaciones virtuales', 'Presencial en San Pedro Sula', 'Sesiones y acompañamiento trimestral'],
    consultationFocusOptions: [
      'Eliminar y reestructurar deudas acumuladas',
      'Organizar mi presupuesto mensual y frenar fugas de dinero',
      'Crear mi fondo de emergencia y plan de ahorro familiar',
      'Planificar la compra de vivienda o proyectos patrimoniales',
      'Estrategia de inversión inicial y plan de retiro',
      'Diagnóstico integral de salud financiera personal'
    ]
  },
  empresarial: {
    id: 'empresarial',
    type: 'empresarial',
    title: 'Consultoría Financiera para Empresas & PyMEs',
    badge: 'Negocios & Corporativo',
    tagline: 'Rentabilidad sólida, flujo de caja predecible y decisiones con sustento financiero',
    description: 'Servicio de consultoría financiera estratégica para directores, gerentes y propietarios de empresas. Transformamos cifras contables en herramientas de gestión para optimizar el capital de trabajo, proteger la liquidez y maximizar la rentabilidad.',
    targetAudience: 'Dueños de empresas, directores generales, directores financieros (CFO) y juntas directivas de PyMEs y medianas empresas en crecimiento.',
    painPoints: [
      'Falta de visibilidad sobre el flujo de caja futuro: "Vendemos bien, pero la cuenta bancaria siempre está ajustada".',
      'Dificultad para determinar los costos reales, punto de equilibrio y rentabilidad por línea de producto o servicio.',
      'Cuentas por cobrar retrasadas que asfixian el capital de trabajo del negocio.',
      'Ausencia de un presupuesto anual formal que guíe las decisiones de gasto y contratación.',
      'Complejidad para acceder a financiamiento bancario en condiciones favorables o negociar pasivos.'
    ],
    keyBenefits: [
      'Proyección confiable de flujo de efectivo a 13 semanas y 12 meses vista para evitar crisis de liquidez.',
      'Estructuración técnica de costos fijos, variables y márgenes reales de contribución por producto o cliente.',
      'Diseño e implementación de KPIs financieros ejecutivos para toma de decisiones ágiles.',
      'Optimización del capital de trabajo y ciclo de conversión del efectivo (cobranza, inventarios y proveedores).',
      'Acompañamiento como Asesor Financiero Externo (Fractional CFO / CFO on Demand).'
    ],
    modules: [
      {
        title: 'Diagnóstico Integral de Salud Financiera & Ratios de Gestión',
        description: 'Auditoría analítica de estados financieros (Balance General y Estado de Resultados), evaluando liquidez, solvencia, endeudamiento, EBITDA y rendimiento sobre capital (ROE/ROA).',
        iconName: 'BarChart3',
        deliverable: 'Informe Ejecutivo de Diagnóstico Financiero con semáforo de riesgos y oportunidades.'
      },
      {
        title: 'Gestión y Proyección del Flujo de Caja (Cash Flow)',
        description: 'Modelado financiero del flujo de efectivo operativo, ciclo de cobranza a clientes, programación de pagos a proveedores e identificación de brechas de liquidez.',
        iconName: 'Wallet',
        deliverable: 'Modelo dinámico de Flujo de Caja Proyectado a 13 semanas y 12 meses en Excel/Google Sheets.'
      },
      {
        title: 'Estructuración de Costos, Márgenes & Fijación de Precios',
        description: 'Desglose minucioso de costos directos, indirectos, gastos operativos y punto de equilibrio financiero para asegurar que cada línea de negocio genere margen positivo.',
        iconName: 'Layers',
        deliverable: 'Calculadora de Costos, Punto de Equilibrio y Política de Precios y Descuentos.'
      },
      {
        title: 'Presupuestación Anual y Control Presupuestario',
        description: 'Elaboración del presupuesto corporativo integral por centro de costo o departamento, con matriz mensual de variaciones (Presupuestado vs. Real).',
        iconName: 'CalendarCheck',
        deliverable: 'Presupuesto Corporativo Anual consolidado con tablero de control de desviaciones.'
      },
      {
        title: 'Asesoría Estratégica Financiera (Fractional CFO / CFO Externo)',
        description: 'Participación en comités mensuales de dirección, análisis de viabilidad para nuevas inversiones (CAPEX), relación con entidades bancarias y planeación de expansión.',
        iconName: 'Briefcase',
        deliverable: 'Presentación ejecutiva mensual a Junta Directiva y seguimiento de KPIs estratégicos.'
      }
    ],
    deliverables: [
      'Diagnóstico financiero integral con matriz de riesgos y oportunidades',
      'Herramienta de flujo de caja proyectado a corto y mediano plazo',
      'Matriz de costos unitarios, punto de equilibrio y márgenes por producto/servicio',
      'Presupuesto anual maestro por centros de costo',
      'Sesiones ejecutivas mensuales de comité financiero y toma de decisiones'
    ],
    modalities: ['Diagnóstico Financiero Puntual (Auditoría & Hoja de Ruta)', 'Acompañamiento Continuo Mensual (CFO Externo)', 'Reuniones híbridas / presenciales en San Pedro Sula y Centroamérica'],
    consultationFocusOptions: [
      'Optimización de flujo de caja y capital de trabajo',
      'Análisis de costos, márgenes y políticas de precios',
      'Diagnóstico financiero integral y auditoría de rentabilidad',
      'Presupuesto anual maestro y control de desviaciones',
      'Servicio de CFO Externo / Acompañamiento a Junta Directiva',
      'Evaluación de viabilidad para financiamiento o nuevas inversiones'
    ]
  }
};

export interface FinancialHealthQuizQuestion {
  id: number;
  question: string;
  track: 'personal' | 'empresarial';
  options: {
    label: string;
    points: number;
  }[];
}

export const FINANCIAL_QUIZ_QUESTIONS: {
  personal: FinancialHealthQuizQuestion[];
  empresarial: FinancialHealthQuizQuestion[];
} = {
  personal: [
    {
      id: 1,
      track: 'personal',
      question: '¿Con qué frecuencia registras y controlas tus ingresos y gastos mensuales?',
      options: [
        { label: 'Tengo un presupuesto detallado y lo reviso cada semana/mes.', points: 3 },
        { label: 'Sé más o menos cuánto entra y sale, pero no lo registro formalmente.', points: 2 },
        { label: 'No llevo control; con frecuencia me quedo sin dinero antes de fin de mes.', points: 1 },
      ],
    },
    {
      id: 2,
      track: 'personal',
      question: '¿Qué porcentaje de tus ingresos mensuales se destina al pago de deudas (tarjetas, créditos)?',
      options: [
        { label: 'Menos del 20% de mis ingresos (o no tengo deudas con intereses).', points: 3 },
        { label: 'Entre el 25% y 40% de mis ingresos.', points: 2 },
        { label: 'Más del 45% de mis ingresos, o solo pago el saldo mínimo de las tarjetas.', points: 1 },
      ],
    },
    {
      id: 3,
      track: 'personal',
      question: '¿Cuentas con un fondo de emergencia para imprevistos?',
      options: [
        { label: 'Sí, tengo ahorrado entre 3 y 6 meses de mis gastos fijos en una cuenta segura.', points: 3 },
        { label: 'Tengo algo ahorrado, pero cubre menos de 1 o 2 meses de gastos.', points: 2 },
        { label: 'No tengo ahorros para emergencias; tendría que endeudarme ante un imprevisto.', points: 1 },
      ],
    },
  ],
  empresarial: [
    {
      id: 1,
      track: 'empresarial',
      question: '¿Tienen proyecciones de flujo de caja que anticipen la liquidez a 3-6 meses vista?',
      options: [
        { label: 'Sí, contamos con un flujo proyectado y actualizado semanal o mensualmente.', points: 3 },
        { label: 'Miramos el saldo en cuentas bancarias a diario, pero sin proyección formal.', points: 2 },
        { label: 'Frecuentemente nos sorprenden baches de liquidez para pagar nómina o proveedores.', points: 1 },
      ],
    },
    {
      id: 2,
      track: 'empresarial',
      question: '¿Tienen calculados con precisión el margen de contribución y punto de equilibrio por producto o servicio?',
      options: [
        { label: 'Sí, conocemos con exactitud el costo real, margen y rentabilidad de cada línea.', points: 3 },
        { label: 'Tenemos estimados generales, pero algunos costos indirectos no están bien asignados.', points: 2 },
        { label: 'No sabemos con certeza qué productos o clientes nos generan utilidad real y cuáles pérdidas.', points: 1 },
      ],
    },
    {
      id: 3,
      track: 'empresarial',
      question: '¿Cuentan con un presupuesto corporativo anual y comités de seguimiento de KPIs financieros?',
      options: [
        { label: 'Sí, operamos bajo presupuesto anual y revisamos variaciones mensualmente.', points: 3 },
        { label: 'Hacemos metas de ventas anuales, pero no control presupuestario de egresos.', points: 2 },
        { label: 'No tenemos presupuesto formal; las decisiones se toman sobre la marcha.', points: 1 },
      ],
    },
  ],
};
