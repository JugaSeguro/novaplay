import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Gamepad2, PlayCircle, Zap, ShieldCheck, ArrowLeft, Target, Award, PieChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const SportsbookPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors mb-12 group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Volver al Inicio
                </Link>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Heading & Provider */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-6">
                            <Trophy size={16} />
                            SPORTSBOOK B2B BY ALTENAR
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Solución de Apuestas <br />
                            <span className="gradient-text">Top-Tier Global</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Nuestro Sportsbook, provisto por Altenar, ofrece una experiencia de navegación intuitiva y herramientas de última generación diseñadas para maximizar el compromiso del usuario y los márgenes operativos.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Zap className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Streaming Integrado</h3>
                                <p className="text-slate-400 text-sm">Transmisiones en vivo para eSports y eventos destacados directamente en la interfaz.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Award className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Bet Builder</h3>
                                <p className="text-slate-400 text-sm">Permite a los usuarios crear sus propias cuotas combinadas en un mismo partido.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Key Categories */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <Target className="text-orange-500" />
                                Categorías de Juego
                            </h2>

                            <div className="grid gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">⚽ Deportes Reales</h4>
                                    <p className="text-slate-400 text-sm">Fútbol, Baloncesto, Tenis, NFL, MLB, NHL y Tenis de Mesa con streaming.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">🕹️ eSports & eFootball</h4>
                                    <p className="text-slate-400 text-sm">CS, LoL, Valorant y ligas simuladas premium como eSoccer Battle y GT Leagues.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-1">🎥 Deportes Virtuales</h4>
                                    <p className="text-slate-400 text-sm">Disponibles 24/7: V-Fútbol, V-Carreras de Caballos, Galgos y más con streaming.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Special Functions Grid */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-4">Funciones Especiales</h2>
                        <p className="text-slate-400">Herramientas diseñadas para aumentar la retención y satisfacción del cliente.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Function Card */}
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:border-orange-500/50 transition-colors group">
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">Pago Anticipado (Early Win)</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Si el equipo toma una ventaja específica, la apuesta se paga como ganada antes de terminar.
                                <span className="block mt-2 text-slate-300 italic">(Fútbol: 2 goles, Basket: 18 pts, MLB: 5 innings)</span>
                            </p>
                        </div>
                        {/* Function Card */}
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:border-orange-500/50 transition-colors group">
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">Cashback 0-0</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                "Empate Aburrido": En partidos seleccionados de fútbol, si el resultado final es 0-0, se reembolsa la apuesta simple o se anula la selección en múltiples.
                            </p>
                        </div>
                        {/* Function Card */}
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:border-orange-500/50 transition-colors group">
                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">Parlay Bonus</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Bonificación extra sobre las ganancias en apuestas múltiples. Cuantas más selecciones añada el usuario, mayor será el bonus recibido (Combo Bonus).
                            </p>
                        </div>
                    </div>
                </div>

                {/* Cash Out & Odds Boost Section */}
                <div className="mt-24 grid lg:grid-cols-2 gap-8">
                    <div className="p-10 bg-gradient-to-br from-blue-500/10 to-transparent border border-white/10 rounded-[3rem]">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-blue-500/20 rounded-2xl text-blue-400">
                                <PieChart size={32} />
                            </div>
                            <h2 className="text-2xl font-bold font-outfit text-white">Cash Out (Cerrar Apuesta)</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex gap-4 p-4 bg-white/5 rounded-2xl">
                                <span className="text-blue-400 font-bold">Total:</span>
                                <p className="text-slate-400 text-sm">El usuario cierra la apuesta completa y recibe el pago ofrecido en ese instante.</p>
                            </div>
                            <div className="flex gap-4 p-4 bg-white/5 rounded-2xl">
                                <span className="text-blue-400 font-bold">Parcial:</span>
                                <p className="text-slate-400 text-sm">Permite retirar solo una parte del stake, dejando el resto activo hasta el final del evento.</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-10 bg-gradient-to-br from-orange-500/10 to-transparent border border-white/10 rounded-[3rem]">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-orange-500/20 rounded-2xl text-orange-500">
                                <PlayCircle size={32} />
                            </div>
                            <h2 className="text-2xl font-bold font-outfit text-white">Odds Boost Diarios</h2>
                        </div>
                        <p className="text-slate-400 mb-6 font-medium">
                            Mejoramos temporalmente la cuota de mercados específicos diariamente, permitiendo un mayor rendimiento para el usuario.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                                Visibilidad en página principal del Sportsbook
                            </li>
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                                Marcado especial dentro de cada partido
                            </li>
                            <li className="flex items-center gap-3 text-slate-300 text-sm">
                                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                                Enfoque en eventos destacados y ligas premium
                            </li>
                        </ul>
                    </div>
                </div>

                {/* UX Section */}
                <div className="mt-24 bg-slate-900/50 border border-white/10 rounded-[40px] p-12 lg:p-16 relative overflow-hidden">
                    <div className="text-center max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold font-outfit mb-6">Experiencia de Usuario Superior</h2>
                        <p className="text-slate-400 text-lg mb-12">
                            Nuestra interfaz está optimizada para cualquier dispositivo, asegurando una navegación intuitiva y un proceso de apuesta rápido y seguro.
                        </p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="flex flex-col items-center gap-3 text-white font-medium p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors">
                                <div className="p-3 bg-green-500/10 rounded-full text-green-500 mb-1">
                                    <ShieldCheck size={24} />
                                </div>
                                Pago Rápido
                            </div>
                            <div className="flex flex-col items-center gap-3 text-white font-medium p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-400/30 transition-colors">
                                <div className="p-3 bg-blue-400/10 rounded-full text-blue-400 mb-1">
                                    <Gamepad2 size={24} />
                                </div>
                                Gaming Hub
                            </div>
                            <div className="flex flex-col items-center gap-3 text-white font-medium p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors">
                                <div className="p-3 bg-orange-500/10 rounded-full text-orange-500 mb-1">
                                    <Zap size={24} />
                                </div>
                                Real-Time Data
                            </div>
                            <div className="flex flex-col items-center gap-3 text-white font-medium p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                                <div className="p-3 bg-purple-500/10 rounded-full text-purple-500 mb-1">
                                    <PieChart size={24} />
                                </div>
                                BI Analytics
                            </div>
                        </div>
                    </div>
                    {/* <div className="relative aspect-video bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center">
                            <PlayCircle className="text-white/20" size={80} />
                            <p className="absolute bottom-6 text-slate-500 text-xs tracking-widest uppercase">Streaming demo available</p>
                        </div> */}
                </div>
            </div>
        </div>
    );
};

export default SportsbookPage;
