import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, ShieldCheck, Globe, Scale, ArrowLeft, Target, Briefcase, Landmark, Building2, Gavel } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useModal } from '../context/ModalContext';

const LicenciasPage: React.FC = () => {
    const { openModal } = useModal();
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px] -z-10" />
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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-bold mb-6">
                            <ShieldCheck size={16} />
                            CUMPLIMIENTO & REGULACIÓN
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Opera con Total <br />
                            <span className="gradient-text">Seguridad Legal</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Proporcionamos el marco legal y operativo necesario para que tu casino cumpla con los estándares internacionales. Gestionamos licencias, cuentas bancarias y auditorías.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Landmark className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Banca Corporativa</h3>
                                <p className="text-slate-400 text-sm">Apertura de cuentas bancarias y soluciones de pago para operaciones de alto riesgo.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Scale className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Cumplimiento</h3>
                                <p className="text-slate-400 text-sm">Asesoría continua en normativas locales y regulaciones contra el lavado de dinero (AML).</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Key Areas */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <Globe className="text-orange-500" />
                                Jurisdicciones Principales
                            </h2>

                            <div className="space-y-4">
                                <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="text-white font-bold">Curaçao eGaming</h4>
                                        <span className="text-[10px] bg-orange-500/10 text-orange-500 px-2 py-1 rounded-md uppercase font-bold">Popular</span>
                                    </div>
                                    <p className="text-slate-400 text-sm">La opción más eficiente para operadores que buscan alcance global con múltiples verticals.</p>
                                </div>
                                <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-2">Malta Gaming Authority (MGA)</h4>
                                    <p className="text-slate-400 text-sm">Prestigio europeo y confianza máxima para mercados altamente regulados.</p>
                                </div>
                                <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
                                    <h4 className="text-white font-bold mb-2">Kahnawake Gaming Commission</h4>
                                    <p className="text-slate-400 text-sm">Excelente para mercados norteamericanos con costos de mantenimiento atractivos.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Extra Services Grid */}
                <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:bg-white/5 transition-colors">
                        <Building2 className="text-orange-500 mb-6" size={40} />
                        <h3 className="text-xl font-bold text-white mb-4">Constitución Societaria</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Creamos estructuras legales eficientes en las jurisdicciones más convenientes para tu modelo de negocio.
                        </p>
                    </div>
                    <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:bg-white/5 transition-colors">
                        <Gavel className="text-orange-500 mb-6" size={40} />
                        <h3 className="text-xl font-bold text-white mb-4">Certificación de RNG</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Gestionamos las auditorías necesarias para certificar que tu software de casino cumple con los estándares técnicos requeridos.
                        </p>
                    </div>
                    <div className="p-8 bg-slate-900/50 border border-white/10 rounded-[2rem] hover:bg-white/5 transition-colors">
                        <ShieldCheck className="text-orange-500 mb-6" size={40} />
                        <h3 className="text-xl font-bold text-white mb-4">Protección de Datos</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Aseguramos que tu plataforma cumpla con el GDPR y otras regulaciones internacionales de privacidad de datos.
                        </p>
                    </div>
                </div>

                {/* Legal Banner */}
                <div className="mt-24 p-12 bg-white/5 border border-white/10 rounded-[3rem] text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none" />
                    <h2 className="text-3xl font-bold font-outfit mb-6 text-white">¿Listo para obtener tu licencia?</h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
                        Nuestros expertos legales te guiarán paso a paso en el proceso de solicitud, asegurando que cumplas con todos los requisitos técnicos y operativos.
                    </p>
                    <button
                        onClick={() => openModal('LEAD', { plan: 'Asesoría Legal' })}
                        className="px-10 py-4 bg-orange-500 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-orange-500/20"
                    >
                        Consultar Asesoría Pro
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LicenciasPage;
