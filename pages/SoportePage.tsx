import React from 'react';
import { motion } from 'framer-motion';
import { Headset, Zap, ShieldCheck, ArrowLeft, MessageSquare, Microscope, LifeBuoy, Users, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const SoportePage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-6">
                            <Headset size={16} />
                            ASISTENCIA TÉCNICA Y OPERATIVA
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Acompañamiento <br />
                            <span className="gradient-text">Experto 24/7</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            No solo proveemos tecnología, sino un respaldo humano constante. Nuestro equipo técnico monitorea tu infraestructura y resuelve tus dudas en tiempo récord.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Clock className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Respuesta Inmediata</h3>
                                <p className="text-slate-400 text-sm">Tiempos de respuesta inferiores a 15 minutos para incidencias críticas.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Users className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Account Manager</h3>
                                <p className="text-slate-400 text-sm">Un gestor dedicado que conoce tu proyecto y coordina tus necesidades.</p>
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
                                <LifeBuoy className="text-orange-500" />
                                Canales de Soporte
                            </h2>

                            <div className="grid gap-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4 items-center">
                                    <MessageSquare className="text-blue-400" />
                                    <div>
                                        <h4 className="text-white font-bold">Chat en Vivo Pro</h4>
                                        <p className="text-slate-400 text-xs">Comunicación instantánea vía Slack o Telegram para socios.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4 items-center">
                                    <Globe className="text-blue-400" />
                                    <div>
                                        <h4 className="text-white font-bold">Multi-Idioma</h4>
                                        <p className="text-slate-400 text-xs">Asistencia completa en Español, Inglés, Portugués e Italiano.</p>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4 items-center">
                                    <Microscope className="text-blue-400" />
                                    <div>
                                        <h4 className="text-white font-bold">Monitoreo 24/7</h4>
                                        <p className="text-slate-400 text-xs">Vigilancia proactiva de servidores para evitar caídas de servicio.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Training section */}
                <div className="mt-24 p-10 lg:p-16 bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10 rounded-[3rem] relative overflow-hidden">
                    <div className="max-w-3xl">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-6 text-white">Capacitación Continua</h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            Formamos a tu personal operativo en el uso del Backoffice, gestión de bonos y atención al cliente para que tu equipo sea autónomo y eficiente.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-2 text-white font-bold">
                                <ShieldCheck className="text-green-500" size={20} />
                                Webinars Mensuales
                            </div>
                            <div className="flex items-center gap-2 text-white font-bold">
                                <ShieldCheck className="text-green-500" size={20} />
                                Documentación API
                            </div>
                            <div className="flex items-center gap-2 text-white font-bold">
                                <ShieldCheck className="text-green-500" size={20} />
                                Manual Operativo
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SoportePage;
