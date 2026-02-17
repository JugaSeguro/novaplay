import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, PieChart, Users, Zap, ShieldCheck, ArrowLeft, Target, BarChart3, Fingerprint, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const BackofficePage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />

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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-6">
                            <LayoutDashboard size={16} />
                            SOFTWARE DE GESTIÓN CENTRALIZADA
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Control Total de tu <br />
                            <span className="gradient-text">Operación Digital</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Nuestra suite administrativa te permite gestionar cada aspecto de tu casino en tiempo real. Auditoría, marketing, CRM y gestión de riesgos en una sola herramienta potente.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <BarChart3 className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">BI & Analytics</h3>
                                <p className="text-slate-400 text-sm">Visualización avanzada de GGR, NGR y KPI críticos de negocio.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Users className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">CRM Avanzado</h3>
                                <p className="text-slate-400 text-sm">Segmentación de usuarios y automatización de campañas de marketing.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Key Modules */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <Target className="text-orange-500" />
                                Módulos Principales
                            </h2>

                            <div className="space-y-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Fingerprint className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Gestión de Seguridad</h4>
                                        <p className="text-slate-400 text-sm">Auditoría completa de transacciones y accesos multinivel para empleados.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Zap className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Bonos & Promociones</h4>
                                        <p className="text-slate-400 text-sm">Motor flexible para crear bonos de bienvenida, recarga y programas VIP.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <PieChart className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Reporting Financiero</h4>
                                        <p className="text-slate-400 text-sm">Informes detallados por divisa, método de pago y proveedor de juegos.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Dashboard Previews or Extra info */}
                <div className="mt-24">
                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <Activity size={100} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Real-Time Monitoring</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Observa la actividad de tus jugadores en vivo. Detecta patrones sospechosos o momentos de alta tracción instantáneamente.
                            </p>
                        </div>
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <PieChart size={100} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">Risk Management</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Herramientas de control de apuestas y límites de usuario automáticos para proteger los márgenes operativos.
                            </p>
                        </div>
                        <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <Users size={100} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">CMS Integrado</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Gestiona banners, términos y condiciones y contenido estático de tu sitio web sin necesidad de programadores.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BackofficePage;
