import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ClipboardList,
    Palette,
    Plug,
    ShieldCheck,
    Rocket,
    ArrowRight
} from 'lucide-react';

const HowItWorksPage: React.FC = () => {
    const steps = [
        {
            number: '01',
            title: 'Definición del Proyecto',
            description: 'Analizamos tus objetivos, mercados, licencia y modelo de negocio.',
            icon: ClipboardList,
            color: 'blue'
        },
        {
            number: '02',
            title: 'Personalización',
            description: 'Adaptamos la plataforma a tu marca, diseño, idioma y experiencia de usuario.',
            icon: Palette,
            color: 'purple'
        },
        {
            number: '03',
            title: 'Integración Técnica',
            description: 'Conexión vía API única para juegos, pagos y backoffice.',
            icon: Plug,
            color: 'orange'
        },
        {
            number: '04',
            title: 'Pruebas & Validación',
            description: 'Testing funcional, seguridad y rendimiento.',
            icon: ShieldCheck,
            color: 'green'
        },
        {
            number: '05',
            title: 'Lanzamiento & Escalado',
            description: 'Puesta en producción, monitoreo y crecimiento progresivo.',
            icon: Rocket,
            color: 'red'
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-blue-400 text-sm font-semibold mb-6">
                            PROCESO SIMPLIFICADO
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Lanza tu Casino en <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                                Tiempo Récord
                            </span>
                        </h1>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto">
                            Nuestro proceso está optimizado para reducri complexidad técnica y acelerar el time-to-market.
                        </p>
                    </motion.div>
                </div>

                {/* Timeline / Steps */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Vertical Line (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-orange-500/0 -translate-x-1/2 rounded-full" />

                    <div className="space-y-12 md:space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Content Side */}
                                <div className={`flex-1 text-center ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                    <div className={`inline-flex items-center gap-2 mb-4 text-${step.color}-400 font-bold tracking-wider text-sm`}>
                                        <span className="w-8 h-px bg-current opacity-50" />
                                        PASO {step.number}
                                        <span className="w-8 h-px bg-current opacity-50" />
                                    </div>
                                    <h3 className="text-2xl lg:text-3xl font-bold font-outfit text-white mb-4">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-400 text-lg leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Center Icon */}
                                <div className="relative z-10 flex-shrink-0">
                                    <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-slate-900 border-4 border-slate-950 shadow-[0_0_0_4px_rgba(255,255,255,0.05)] flex items-center justify-center relative group">
                                        <div className={`absolute inset-0 rounded-full bg-${step.color}-500/20 blur-md group-hover:bg-${step.color}-500/40 transition-all duration-300`} />
                                        <step.icon size={32} className={`text-${step.color}-500 relative z-10`} />

                                        {/* Connector Line for Mobile */}
                                        {index !== steps.length - 1 && (
                                            <div className="md:hidden absolute top-full left-1/2 w-1 h-12 bg-slate-800 -translate-x-1/2" />
                                        )}
                                    </div>
                                </div>

                                {/* Empty Side for Balance */}
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-32 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block p-1 rounded-full bg-slate-800/50 border border-white/10"
                    >
                        <Link to="/contacto">
                            <button className="flex items-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-slate-200 transition-colors">
                                Iniciar mi Proyecto
                                <ArrowRight size={20} />
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default HowItWorksPage;
