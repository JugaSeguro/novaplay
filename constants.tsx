
import React from 'react';
import {
  Gamepad2,
  Trophy,
  CreditCard,
  LayoutDashboard,
  FileCheck,
  Headset,
  Settings,
  Palette,
  Rocket
} from 'lucide-react';
import { Service, Plan, Step } from './types';

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Casino & Juegos',
    description: 'Acceso a miles de slots, juegos de mesa y casino en vivo de los mejores proveedores del mundo.',
    longDescription: 'Nuestra solución de casino ofrece la librería de juegos más extensa y actualizada del mercado. Colaboramos con los proveedores líderes para garantizar una experiencia de usuario fluida, segura y altamente entretenida.',
    features: [
      'Más de 5,000 slots premium integradas',
      'Mesas de casino en vivo con crupieres reales',
      'Integración vía API única y estable',
      'Actualizaciones semanales de nuevos títulos',
      'Certificación RNG para juego justo'
    ],
    highlight: 'La mayor selección de contenido de juego en una sola integración.',
    link: '/casino',
    icon: <Gamepad2 className="w-8 h-8" />
  },
  {
    id: 2,
    title: 'Sportsbook',
    description: 'Plataforma completa de apuestas deportivas con cuotas competitivas y miles de eventos mensuales.',
    longDescription: 'Nuestra solución Sportsbook, provista por Altenar (B2B), ofrece una cobertura global de deportes reales, eSports y deportes virtuales. Con funciones avanzadas como Bet Builder, Early Win y Odds Boost diario, garantizamos la mejor experiencia de apuestas para tus usuarios en móvil y desktop.',
    features: [
      'Cobertura total: Deportes Reales, eSports y Virtuales',
      'Funciones Pro: Bet Builder y Cash Out (Total/Parcial)',
      'Early Win: Pago anticipado por ventaja de goles/puntos',
      'Odds Boost: Probabilidades aumentadas diariamente',
      'Cashback 0-0 y Parlay Bonus acumulador'
    ],
    highlight: 'Tecnología robusta provista por Altenar para dominar el mercado de las apuestas.',
    link: '/sportsbook',
    icon: <Trophy className="w-8 h-8" />
  },
  {
    id: 3,
    title: 'Métodos de Pago',
    description: 'Integración con pasarelas locales e internacionales, criptomonedas y sistemas de retiro rápido.',
    longDescription: 'Ofrecemos una plataforma de pagos flexible y orientada al producto para mercados globales. Soportamos los métodos más populares en UE, EE.UU., Canadá y LATAM, además de soluciones Cripto. Nuestra suite incluye conciliación automatizada y reportes financieros detallados.',
    features: [
      'Soportes regionales (UE, US, LATAM)',
      'Integración Cripto y Web3 (BTC, ETH, USDC)',
      'Conciliación automatizada nivel transacción',
      'Liquidación multidivisa y control operativo',
      'Detección de discrepancias y reporting'
    ],
    highlight: 'Transacciones seguras, rápidas y diversificadas para tus usuarios.',
    link: '/pagos',
    icon: <CreditCard className="w-8 h-8" />
  },
  {
    id: 4,
    title: 'Backoffice & Gestión',
    description: 'Panel centralizado para control de usuarios, auditoría de transacciones y marketing avanzado.',
    longDescription: 'Toma el control absoluto de tu operación con nuestra suite administrativa. Visualiza datos en tiempo real, gestiona perfiles de usuarios y ejecuta campañas de fidelización con pocos clics.',
    features: [
      'Análisis de datos y reportística avanzada',
      'Sistema de segmentación de usuarios (CRM)',
      'Gestor de bonos y programas de lealtad',
      'Auditoría completa de movimientos financieros',
      'Acceso multinivel y seguridad biométrica'
    ],
    highlight: 'Información estratégica para maximizar la rentabilidad de tu casino.',
    link: '/backoffice',
    icon: <LayoutDashboard className="w-8 h-8" />
  },
  {
    id: 5,
    title: 'Licencias',
    description: 'Asesoría y cobertura legal con licencias internacionales para operar con total tranquilidad.',
    longDescription: 'Entendemos la complejidad regulatoria del iGaming. Ofrecemos soluciones llave en mano bajo paraguas legales internacionales para que puedas operar de manera legal y ética desde el primer día.',
    features: [
      'Gestión de licencias en Curazao, Malta y Kahnawake',
      'Asesoría en cumplimiento normativo local',
      'Apertura de cuentas bancarias corporativas',
      'Certificaciones de software y auditorías externas',
      'Estructuración legal para operaciones globales'
    ],
    highlight: 'Respaldo legal sólido para una operación sin fronteras.',
    link: '/licencias',
    icon: <FileCheck className="w-8 h-8" />
  },
  {
    id: 6,
    title: 'Soporte 24/7',
    description: 'Equipo especializado disponible en todo momento para resolver incidencias técnicas y operativas.',
    longDescription: 'Tu éxito es nuestra prioridad. Nuestro equipo de soporte técnico y gestión de cuentas te acompaña 24/7 para asegurar que tu plataforma nunca se detenga y tus usuarios siempre estén satisfechos.',
    features: [
      'Atención multilingüe vía chat y ticket',
      'Account Manager dedicado para tu proyecto',
      'Monitoreo proactivo de infraestructura',
      'Resolución de incidencias en tiempo récord',
      'Capacitación continua para tu personal'
    ],
    highlight: 'Acompañamiento experto en cada etapa de tu crecimiento.',
    link: '/soporte',
    icon: <Headset className="w-8 h-8" />
  }
];

export const PLANS: Plan[] = [
  {
    name: 'START',
    price: 'Consultar',
    features: [
      'Casino base',
      'Soporte básico',
      'Plataforma web responsiva',
      'Gestión de usuarios',
      'Informes básicos'
    ],
    cta: 'Empezar ahora'
  },
  {
    name: 'PRO',
    price: 'Consultar',
    isPopular: true,
    features: [
      'Casino + Sportsbook',
      'Pagos integrados localmente',
      'Soporte en vivo dedicado',
      'Herramientas de CRM',
      'Bonos y promociones'
    ],
    cta: 'Solicitar Demo'
  },
  {
    name: 'ENTERPRISE',
    price: 'Consultar',
    features: [
      'Todo incluido (Premium)',
      'Licencia operativa',
      'App nativa Android/iOS',
      'Soporte 24/7 Priority',
      'Infraestructura escalable'
    ],
    cta: 'Hablar con Ventas'
  }
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: 'Elige tu configuración',
    description: 'Selecciona entre Casino, Sportsbook o ambos según tu modelo de negocio.',
    icon: <Settings className="w-10 h-10" />
  },
  {
    number: 2,
    title: 'Personaliza tu marca',
    description: 'Define tus colores, logotipos, métodos de pago e idiomas preferidos.',
    icon: <Palette className="w-10 h-10" />
  },
  {
    number: 3,
    title: 'Lanza y administra',
    description: 'Tu plataforma en vivo con backoffice potente y soporte ininterrumpido.',
    icon: <Rocket className="w-10 h-10" />
  }
];
