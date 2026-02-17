
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    Cpu,
    Zap,
    ShieldCheck,
    Globe,
    Database,
    Code2,
    Server,
    Layers
} from 'lucide-react';



const TechnicalDetails: React.FC = () => {
    const technologies = [
        {
            icon: <Code2 className="text-blue-500" />,
            title: "Frontend Architecture",
            description: "Construido con React 18 y TypeScript para un código robusto, mantenible y escalable.",
            stack: ["React", "TypeScript", "Vite"]
        },
        {
            icon: <Zap className="text-orange-500" />,
            title: "Performance & Animations",
            description: "Animaciones fluidas a 60fps con Framer Motion y carga instantánea optimizada.",
            stack: ["Framer Motion", "Tailwind CSS", "Image Optimization"]
        },
        {
            icon: <Server className="text-purple-500" />,
            title: "Backend & Infra",
            description: "Infraestructura cloud con auto-scaling para soportar miles de usuarios concurrentes.",
            stack: ["Node.js", "Redis", "AWS / Edge"]
        },
        {
            icon: <ShieldCheck className="text-green-500" />,
            title: "Seguridad de Grado Bancario",
            description: "Encriptación de datos de extremo a extremo y protección activa contra ataques DDoS.",
            stack: ["SSL", "AES-256", "WAF Protection"]
        }
    ];

    return (
        <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto font-outfit relative z-10">
            {/* Header Section */}
            <div className="mb-20">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 mb-8 transition-colors group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Volver al inicio
                </Link>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white"
                >
                    Nuestra <span className="gradient-text">Arquitectura</span>
                </motion.h1>
                <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
                    Explora la tecnología que impulsa nuestra plataforma. Hemos diseñado un ecosistema digital
                    capaz de procesar millones de transacciones con la latencia más baja del mercado.
                </p>
            </div>

            {/* Tech Cards Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-32">
                {technologies.map((tech, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-10 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-sm hover:border-orange-500/30 transition-all group"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 group-hover:bg-orange-500/10 transition-all duration-500">
                            {React.cloneElement(tech.icon as React.ReactElement, { size: 32 })}
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">{tech.title}</h3>
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            {tech.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {tech.stack.map((item, i) => (
                                <span key={i} className="px-4 py-1.5 bg-slate-900 border border-white/5 rounded-full text-xs font-bold text-slate-300 uppercase tracking-wider">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Detailed Section */}
            <div className="relative p-12 lg:p-20 bg-gradient-to-br from-orange-500/10 to-purple-600/10 rounded-[3rem] border border-white/10 overflow-hidden">
                <div className="absolute top-0 right-0 p-20 opacity-10 blur-3xl bg-orange-500 rounded-full"></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-8 text-white">Escalabilidad Dinámica</h2>
                        <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                            <p>
                                Nuestros sistemas utilizan contenedores orquestados que se ajustan automáticamente
                                a la demanda. No importa si tienes 100 o 100,000 usuarios activos; la experiencia
                                siempre será fluida.
                            </p>
                            <p>
                                La base de datos distribuida garantiza que la información esté disponible y
                                sincronizada en milisegundos a través de múltiples regiones geográficas.
                            </p>
                            <ul className="space-y-4 pt-4">
                                {[
                                    "Uptime garantizado del 99.99%",
                                    "Latencia global inferior a 150ms",
                                    "Backups automáticos cada hora"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-white font-medium">
                                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <div className="h-40 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                                <Globe className="text-blue-400 mb-4" />
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Red Global</span>
                            </div>
                            <div className="h-40 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                                <Layers className="text-orange-400 mb-4" />
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Multi-Layer</span>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="h-40 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                                <Database className="text-purple-400 mb-4" />
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">NoSQL Data</span>
                            </div>
                            <div className="h-40 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                                <Cpu className="text-pink-400 mb-4" />
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">GPU Rendering</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Final CTA */}
            <div className="mt-32 text-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight text-white">
                    ¿Listo para lanzar tu <br /> <span className="gradient-text">Imperio Digital</span>?
                </h2>
                <Link to="/">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-5 bg-orange-500 text-white rounded-2xl font-black text-xl shadow-2xl shadow-orange-500/20"
                    >
                        Solicitar Propuesta Técnica
                    </motion.button>
                </Link>
            </div>
        </div>
    );
};

export default TechnicalDetails;
