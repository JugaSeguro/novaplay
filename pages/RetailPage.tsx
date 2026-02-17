import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Zap, ShieldCheck, ArrowLeft, Target, Monitor, Smartphone, Building, Users, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

const RetailPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />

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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold mb-6">
                            <Building size={16} />
                            SOLUCIONES TERRESTRES (RETAIL)
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Apuestas Físicas <br />
                            <span className="gradient-text">Omnicanalidad Total</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Lleva tu operación al mundo físico con nuestras terminales de autoservicio y sistemas de gestión para locales de apuestas. Conecta el mundo online con el retail.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Monitor className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Self-Service Terminals</h3>
                                <p className="text-slate-400 text-sm">Terminales táctiles de alta resistencia con interfaz intuitiva para el usuario.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Printer className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Ticketing Eficiente</h3>
                                <p className="text-slate-400 text-sm">Integración con impresoras térmicas y escáneres de alta velocidad.</p>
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
                                Gestión de Locales
                            </h2>

                            <div className="space-y-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <LayoutDashboard className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Caja Centralizada</h4>
                                        <p className="text-slate-400 text-sm">Control de depósitos y retiros físicos sincronizados con la cuenta online.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Smartphone className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Mobile Agent App</h4>
                                        <p className="text-slate-400 text-sm">Permite a tus agentes recolectar apuestas y pagar premios desde el móvil.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                                    <Users className="text-orange-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Gestión de Empleados</h4>
                                        <p className="text-slate-400 text-sm">Permisos detallados y reportes de desempeño por turno y local.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Omni-channel Feature */}
                <div className="mt-24 p-12 lg:p-16 bg-white/5 border border-white/10 rounded-[3rem] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/10 blur-[100px] pointer-events-none" />
                    <h2 className="text-3xl font-bold font-outfit mb-6">El Poder de la Omnicanalidad</h2>
                    <p className="text-slate-400 text-lg max-w-3xl mb-10">
                        Nuestra tecnología permite que un usuario deposite en un local físico, juegue en su móvil y retire sus ganancias nuevamente en el local. Una experiencia sin fricciones que fideliza al cliente.
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-4 text-center">
                            <div className="text-orange-500 font-bold text-2xl mb-1">100%</div>
                            <div className="text-slate-500 text-sm">Sincronizado</div>
                        </div>
                        <div className="p-4 text-center">
                            <div className="text-orange-500 font-bold text-2xl mb-1">LIVE</div>
                            <div className="text-slate-500 text-sm">Data Feeds</div>
                        </div>
                        <div className="p-4 text-center">
                            <div className="text-orange-500 font-bold text-2xl mb-1">SECURE</div>
                            <div className="text-slate-500 text-sm">Audit Trails</div>
                        </div>
                        <div className="p-4 text-center">
                            <div className="text-orange-500 font-bold text-2xl mb-1">FAST</div>
                            <div className="text-slate-500 text-sm">Settlement</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RetailPage;
