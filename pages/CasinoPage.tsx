import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, PlayCircle, Zap, ShieldCheck, ArrowLeft, Target, Award, PieChart, Coins, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const CasinoPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -z-10" />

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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold mb-6">
                            <Gamepad2 size={16} />
                            CONTENIDO PREMIUM DE CASINO
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            La Mayor Librería de <br />
                            <span className="gradient-text">Juegos del Mundo</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Ofrecemos acceso a miles de títulos de los proveedores más prestigiosos de la industria. Desde slots clásicas hasta las últimas innovaciones en casino en vivo.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Coins className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">+5,000 Títulos</h3>
                                <p className="text-slate-400 text-sm">Slots, Jackpots, Meagways y juegos de mesa integrados vía API única.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Users className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Casino en Vivo</h3>
                                <p className="text-slate-400 text-sm">Transmisiones 4K con crupieres reales de Evolution, Pragmatic y más.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Key Features */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <ShieldCheck className="text-orange-500" />
                                Estándares de Calidad
                            </h2>

                            <div className="grid gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">Certificación RNG</h4>
                                    <p className="text-slate-400 text-sm">Todos nuestros juegos cuentan con certificaciones internacionales de juego justo.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">Carga Ultra-Rápida</h4>
                                    <p className="text-slate-400 text-sm">Optimización de activos para un rendimiento perfecto en dispositivos móviles.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">Multimoneda & Cripto</h4>
                                    <p className="text-slate-400 text-sm">Soporte nativo para carteras FIAT y Criptoactivos en todos los juegos.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Categories Grid */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-4">Categorías Disponibles</h2>
                        <p className="text-slate-400">Diversidad de contenido para atraer a todo tipo de perfiles de jugador.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl text-center">
                            <div className="w-12 h-12 bg-orange-500/20 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">🎰</div>
                            <h3 className="font-bold mb-2">Video Slots</h3>
                            <p className="text-slate-500 text-xs">Gráficos de alta fidelidad y mecánicas innovadoras.</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl text-center">
                            <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">🃏</div>
                            <h3 className="font-bold mb-2">Table Games</h3>
                            <p className="text-slate-500 text-xs">Blackjack, Ruleta, Baccarat y Poker en todas sus variantes.</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl text-center">
                            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">🎤</div>
                            <h3 className="font-bold mb-2">Game Shows</h3>
                            <p className="text-slate-500 text-xs">Experiencias inmersivas tipo programa de TV en vivo.</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl text-center">
                            <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">🚀</div>
                            <h3 className="font-bold mb-2">Crash Games</h3>
                            <p className="text-slate-500 text-xs">Juegos instantáneos de alta velocidad y gran tracción social.</p>
                        </div>
                    </div>
                </div>

                {/* API Integration Section */}
                <div className="mt-24 bg-gradient-to-r from-orange-600 to-orange-400 rounded-[3rem] p-12 lg:p-16 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-12 opacity-10">
                        <Zap size={200} />
                    </div>
                    <div className="max-w-2xl relative z-10">
                        <h2 className="text-3xl lg:text-5xl font-bold font-outfit mb-6">Integración vía API Única</h2>
                        <p className="text-white/80 text-lg mb-8">
                            Nuestra solución "Seamless API" te permite acceder a todo nuestro catálogo de juegos con una sola integración técnica. Ahorra meses de desarrollo y mantenimiento.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-md">RESTful API</div>
                            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-md">Webhooks Inmediatos</div>
                            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-md">Panel de Control Tech</div>
                            <div className="px-4 py-2 bg-white/10 rounded-lg backdrop-blur-md">Uptime 99.9%</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CasinoPage;
