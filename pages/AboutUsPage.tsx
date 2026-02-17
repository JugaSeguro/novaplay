import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Code2,
    Network,
    Globe,
    Scale,
    Target,
    Users,
    ArrowRight
} from 'lucide-react';

const AboutUsPage: React.FC = () => {
    const expertise = [
        {
            title: 'Desarrollo de Software',
            icon: Code2,
            description: 'Arquitectura robusta y código limpio para plataformas de alto rendimiento.',
            color: 'blue'
        },
        {
            title: 'Integraciones iGaming',
            icon: Network,
            description: 'Conectividad fluida con proveedores de juegos y pasarelas de pago.',
            color: 'purple'
        },
        {
            title: 'Operación Multi-mercado',
            icon: Globe,
            description: 'Experiencia adaptando productos a diferentes regiones y culturas.',
            color: 'orange'
        },
        {
            title: 'Cumplimiento Técnico',
            icon: Scale,
            description: 'Alineación con regulaciones y estándares de seguridad internacionales.',
            color: 'green'
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-slate-800/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-24 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-slate-400 text-sm font-semibold mb-6">
                            SOBRE NOSOTROS
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Tecnología que Impulsa el <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                                iGaming Global
                            </span>
                        </h1>
                    </motion.div>
                </div>

                {/* Main Content & Mission */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold font-outfit text-white mb-6 flex items-center gap-3">
                            <Target className="text-orange-500" />
                            Nuestra Misión
                        </h2>
                        <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                            <p>
                                <strong className="text-white">NovaPlay Systems</strong> es una empresa tecnológica enfocada en soluciones iGaming de alto rendimiento.
                            </p>
                            <p>
                                Nuestra misión es ofrecer plataformas <span className="text-orange-400">estables</span>, <span className="text-purple-400">seguras</span> y <span className="text-blue-400">escalables</span> para operadores de casino online y apuestas deportivas que buscan diferenciarse en un mercado competitivo.
                            </p>
                            <p>
                                Creemos que la tecnología no debe ser una barrera, sino el motor que permite a los emprendedores centrarse en lo que mejor saben hacer: marketing y operación.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-purple-500/10 rounded-3xl blur-2xl -z-10" />
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                            <Users size={48} className="text-white mb-6" />
                            <blockquote className="text-xl text-slate-200 italic mb-6">
                                "Nuestro enfoque es construir relaciones a largo plazo basadas en confianza, calidad y evolución constante."
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-500">
                                    NP
                                </div>
                                <div>
                                    <div className="text-white font-bold">El Equipo NovaPlay</div>
                                    <div className="text-slate-500 text-sm">Tech & Product</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Expertise Grid */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold font-outfit text-white mb-12 text-center">
                        Combinamos Experiencia en
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {expertise.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-slate-900/30 border border-white/5 p-6 rounded-2xl hover:bg-slate-800/50 hover:border-white/10 transition-colors group"
                            >
                                <div className={`w-12 h-12 rounded-lg bg-${item.color}-500/10 flex items-center justify-center mb-4 text-${item.color}-500 group-hover:scale-110 transition-transform`}>
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                                <p className="text-slate-400 text-sm">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                    <Link to="/contacto">
                        <button className="inline-flex items-center gap-2 text-white border-b border-orange-500 pb-1 hover:text-orange-500 transition-colors group">
                            Hablemos de tu proyecto
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;
