import React from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Globe,
    ArrowRight,
    Send
} from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ContactPage: React.FC = () => {
    const { openModal } = useModal();

    const contactMethods = [
        {
            title: 'Email',
            icon: Mail,
            content: 'contact@novaplay.lat',
            action: 'Enviar correo',
            link: 'mailto:contact@novaplay.lat',
            color: 'blue'
        },
        {
            title: 'Telegram',
            icon: Send,
            content: '@brancafest',
            action: 'Chat en vivo',
            link: 'https://t.me/brancafest',
            color: 'orange'
        },
        {
            title: 'Soporte Global',
            icon: Globe,
            content: 'Asistencia técnica 24/7',
            action: 'Ver servicios',
            link: '/servicios',
            color: 'purple'
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-orange-400 text-sm font-semibold mb-6">
                            CONTACTO
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Hablemos de tu <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                                Proyecto
                            </span>
                        </h1>
                        <h2 className="text-2xl text-white font-semibold mb-6">
                            ¿Estás listo para lanzar tu casino online o sportsbook?
                        </h2>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto">
                            Nuestro equipo está disponible para asesorarte en cada etapa del proceso.
                        </p>
                    </motion.div>
                </div>

                {/* Contact Methods Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    {contactMethods.map((method, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-900/40 border border-white/5 p-8 rounded-2xl hover:bg-slate-900/60 hover:border-white/10 transition-all group text-center flex flex-col items-center"
                        >
                            <div className={`w-16 h-16 rounded-full bg-${method.color}-500/10 flex items-center justify-center mb-6 text-${method.color}-500 group-hover:scale-110 transition-transform`}>
                                <method.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{method.title}</h3>
                            <p className="text-slate-400 mb-8">
                                {method.content}
                            </p>

                            <a
                                href={method.link}
                                className={`mt-auto inline-flex items-center gap-2 text-${method.color}-400 font-semibold hover:text-${method.color}-300 transition-colors`}
                            >
                                {method.action} <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    ))}
                </div>



            </div>
        </div>
    );
};

export default ContactPage;
