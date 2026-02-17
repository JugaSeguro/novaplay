import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import {
    Check,
    Rocket,
    Zap,
    Building2,
    HelpCircle,
    ArrowRight
} from 'lucide-react';

const PlansPage: React.FC = () => {
    const { openModal } = useModal();

    const plans = [
        {
            id: 'start',
            name: 'START',
            subtitle: 'Pensado para lanzamientos rápidos.',
            icon: Rocket,
            color: 'blue',
            price: 'Desde $1,500', // Example placeholder, content says "Prices defined by market"
            features: [
                'Casino Online',
                'Métodos de pago esenciales',
                'Backoffice básico',
                'Soporte técnico'
            ],
            cta: 'Empezar Ahora',
            highlight: false
        },
        {
            id: 'pro',
            name: 'PRO',
            subtitle: 'Para operadores en expansión.',
            icon: Zap,
            color: 'orange',
            price: 'Desde $5,000',
            features: [
                'Casino Online + Sportsbook',
                'CRM avanzado',
                'Bonos y promociones',
                'Reportes financieros',
                'Integraciones regionales'
            ],
            cta: 'Escalar mi Negocio',
            highlight: true
        },
        {
            id: 'enterprise',
            name: 'ENTERPRISE',
            subtitle: 'Solución completamente personalizada.',
            icon: Building2,
            color: 'purple',
            price: 'A Medida',
            features: [
                'Arquitectura a medida',
                'Múltiples marcas o skins',
                'Integraciones específicas',
                'SLA dedicado',
                'Soporte prioritario'
            ],
            cta: 'Contactar Ventas',
            highlight: false
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-orange-500 text-sm font-semibold mb-6">
                            ESCALA TU NEGOCIO
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Planes <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Flexibles</span> para<br />
                            Operadores iGaming
                        </h1>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                            Soluciones adaptadas a cada etapa de crecimiento.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 lg:p-8 backdrop-blur-sm mx-auto max-w-3xl"
                    >
                        <p className="text-lg text-slate-300">
                            "Nuestros planes están diseñados para adaptarse a distintos modelos de negocio, mercados y volúmenes operativos."
                        </p>
                    </motion.div>
                </div>

                {/* Plans Grid */}
                <div className="grid md:grid-cols-3 gap-8 items-stretch mb-20">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`relative p-8 rounded-[2rem] flex flex-col h-full transition-all duration-300 ${plan.highlight
                                    ? 'bg-slate-900 border-2 border-orange-500/50 shadow-[0_0_50px_rgba(249,115,22,0.1)] z-10 scale-105 md:-my-4'
                                    : 'bg-slate-950/50 border border-white/10 hover:border-white/20'
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                                    Más Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <div className={`w-14 h-14 rounded-2xl bg-${plan.color}-500/10 flex items-center justify-center mb-6 text-${plan.color}-500`}>
                                    <plan.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold font-outfit text-white mb-2">{plan.name}</h3>
                                <p className="text-slate-400 text-sm">{plan.subtitle}</p>
                            </div>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {plan.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-slate-300 text-sm">
                                        <div className={`mt-0.5 w-5 h-5 rounded-full bg-${plan.color}-500/10 flex items-center justify-center flex-shrink-0`}>
                                            <Check size={12} className={`text-${plan.color}-500`} strokeWidth={3} />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => openModal('LEAD', { plan: plan.id })}
                                className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${plan.highlight
                                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/20'
                                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                                    }`}
                            >
                                {plan.cta}
                                <ArrowRight size={18} />
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Disclaimer / Note */}
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 text-orange-400 text-sm">
                        <HelpCircle size={16} />
                        <span>Los precios y configuraciones se definen según mercado, licencia y alcance.</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlansPage;
