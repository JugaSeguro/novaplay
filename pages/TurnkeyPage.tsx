import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Zap, ShieldCheck, ArrowLeft, Target, Globe, Server, Code, Settings, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const TurnkeyPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors mb-12 group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Volver al Inicio
                </Link>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Heading & Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold mb-6">
                            <Rocket size={16} />
                            SOLUCIÓN LLAVE EN MANO
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Lanza tu Casino en <br />
                            <span className="gradient-text">Tiempo Récord</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Nuestra solución Turnkey incluye todo lo necesario: plataforma, contenido, pagos y licencias. Tú pones la marca, nosotros ponemos la tecnología y el respaldo legal.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Zap className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Time-to-Market</h3>
                                <p className="text-slate-400 text-sm">Lanzamiento operativo en menos de 4 semanas con configuración estándar.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Settings className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">100% Personalizable</h3>
                                <p className="text-slate-400 text-sm">Frontend único diseñado para reflejar la identidad de tu marca.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Key Components */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <Target className="text-orange-500" />
                                Componentes del Paquete
                            </h2>

                            <div className="grid gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Server className="text-blue-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Hosting Escalable</h4>
                                        <p className="text-slate-400 text-sm">Infraestructura en la nube con redundancia geográfica para 0 caídas.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Code className="text-blue-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Frontend React/Vite</h4>
                                        <p className="text-slate-400 text-sm">Tecnología moderna para una experiencia de usuario rápida y fluida.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Globe className="text-blue-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Multi-idioma & Divisa</h4>
                                        <p className="text-slate-400 text-sm">Configuración lista para mercados globales desde el primer día.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Workflow Section */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-4">Tu Proyecto en 3 Pasos</h2>
                        <p className="text-slate-400">Simplificamos la complejidad tecnológica para que te enfoques en crecer.</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="relative p-8 bg-slate-900/50 border border-white/10 rounded-3xl">
                            <span className="absolute top-4 right-6 text-6xl font-black text-white/5">01</span>
                            <h3 className="text-xl font-bold text-orange-500 mb-4">Briefing & Design</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">Definimos los verticales de juego y el estilo visual de tu plataforma.</p>
                        </div>
                        <div className="relative p-8 bg-slate-900/50 border border-white/10 rounded-3xl">
                            <span className="absolute top-4 right-6 text-6xl font-black text-white/5">02</span>
                            <h3 className="text-xl font-bold text-orange-500 mb-4">Integration</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">Configuramos los métodos de pago y el catálogo de juegos seleccionado.</p>
                        </div>
                        <div className="relative p-8 bg-slate-900/50 border border-white/10 rounded-3xl">
                            <span className="absolute top-4 right-6 text-6xl font-black text-white/5">03</span>
                            <h3 className="text-xl font-bold text-orange-500 mb-4">Go Live</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">Entregamos el control total y lanzamos tu casino al mercado global.</p>
                        </div>
                    </div>
                </div>

                {/* Trust Banner */}
                <div className="mt-24 bg-gradient-to-r from-orange-600 to-orange-400 rounded-[3rem] p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 text-white">
                    <div className="flex-1">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-4">¿Buscas una solución a medida?</h2>
                        <p className="text-white/80 text-lg">Hablamos sobre tus objetivos y te diseñamos una solución turnkey que se ajuste a tu presupuesto y ambición.</p>
                    </div>
                    <button className="px-10 py-4 bg-white text-orange-600 rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
                        Contactar Consultor
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TurnkeyPage;
