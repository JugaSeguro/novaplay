import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Code,
    Monitor,
    Server,
    Layout,
    Headphones,
    Mail,
    ArrowRight
} from 'lucide-react';

const CareersPage: React.FC = () => {
    const areas = [
        {
            title: 'Desarrollo Frontend y Backend',
            icon: Code,
            description: 'Creación de interfaces reactivas y APIs de alto rendimiento.',
            color: 'blue'
        },
        {
            title: 'QA & Automation',
            icon: Monitor,
            description: 'Aseguramiento de calidad y pruebas automatizadas.',
            color: 'purple'
        },
        {
            title: 'DevOps & Infraestructura',
            icon: Server,
            description: 'Gestión de nube, CI/CD y escalabilidad.',
            color: 'orange'
        },
        {
            title: 'Producto y Operaciones',
            icon: Layout,
            description: 'Gestión de roadmap y optimización de procesos.',
            color: 'pink'
        },
        {
            title: 'Soporte Técnico',
            icon: Headphones,
            description: 'Asistencia especializada para nuestros clientes.',
            color: 'green'
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-blue-400 text-sm font-semibold mb-6">
                            ÚNETE AL EQUIPO
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Construye el Futuro del <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                                iGaming con Nosotros
                            </span>
                        </h1>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                            En NovaPlay Systems buscamos profesionales que quieran formar parte de proyectos tecnológicos globales y desafiantes.
                        </p>
                    </motion.div>
                </div>

                {/* Areas of Interest Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 max-w-6xl mx-auto">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-900/40 border border-white/5 p-8 rounded-2xl hover:bg-slate-900/60 hover:border-white/10 transition-all group"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-${area.color}-500/10 flex items-center justify-center mb-6 text-${area.color}-500 group-hover:scale-110 transition-transform`}>
                                <area.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{area.title}</h3>
                            <p className="text-slate-400 text-sm">
                                {area.description}
                            </p>
                        </motion.div>
                    ))}

                    {/* "Your Role" Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 p-8 rounded-2xl flex flex-col justify-center items-center text-center relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h3 className="text-xl font-bold text-white mb-2 relative z-10">¿No ves tu rol?</h3>
                        <p className="text-slate-400 text-sm mb-6 relative z-10">
                            Siempre buscamos talento excepcional.
                        </p>
                        <Link to="/contacto" className="relative z-10">
                            <span className="text-white font-semibold border-b border-blue-500 hover:text-blue-400 transition-colors">
                                Contáctanos espontáneamente
                            </span>
                        </Link>
                    </motion.div>
                </div>

                {/* CTA Section */}
                <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-12 text-center max-w-4xl mx-auto backdrop-blur-sm">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 text-blue-400 mb-6">
                        <Mail size={32} />
                    </div>
                    <h2 className="text-3xl font-bold font-outfit text-white mb-4">
                        ¿Listo para el siguiente paso?
                    </h2>
                    <p className="text-slate-300 text-lg mb-8">
                        Envía tu CV y crece junto a un equipo internacional.
                    </p>
                    <Link to="/contacto">
                        <button className="bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-slate-200 transition-all hover:scale-105 flex items-center gap-2 mx-auto">
                            Aplicar Ahora
                            <ArrowRight size={20} />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CareersPage;
