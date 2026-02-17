import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Gamepad2,
    Trophy,
    LayoutDashboard,
    CreditCard,
    ShieldCheck,
    CheckCircle2,
    ArrowRight,
    Zap
} from 'lucide-react';

const ServicesPage: React.FC = () => {
    const services = [
        {
            id: 'casino',
            title: 'Casino Online',
            icon: Gamepad2,
            description: 'Acceso a una librería global con miles de juegos.',
            features: [
                'Slots, jackpots y megaways',
                'Juegos de mesa clásicos',
                'Casino en vivo con crupieres reales',
                'Integración vía API única'
            ],
            color: 'orange'
        },
        {
            id: 'sportsbook',
            title: 'Sportsbook',
            icon: Trophy,
            description: 'Solución de apuestas deportivas de nivel enterprise.',
            features: [
                'Eventos globales en tiempo real',
                'Bet Builder y Cash Out',
                'Deportes reales, virtuales y eSports',
                'Interfaz optimizada para desktop y mobile'
            ],
            color: 'purple'
        },
        {
            id: 'backoffice',
            title: 'Backoffice & Gestión',
            icon: LayoutDashboard,
            description: 'Suite administrativa centralizada para control total.',
            features: [
                'Gestión de usuarios y roles',
                'Bonos, promociones y programas VIP',
                'Reportes financieros y analítica',
                'Control de riesgo y fraude'
            ],
            color: 'blue'
        },
        {
            id: 'payments',
            title: 'Métodos de Pago',
            icon: CreditCard,
            description: 'Pagos globales adaptados a cada mercado.',
            features: [
                'Tarjetas, transferencias y wallets',
                'Métodos locales por región',
                'Criptomonedas y carteras digitales',
                'Flujos rápidos de depósito y retiro'
            ],
            color: 'green'
        },
        {
            id: 'licenses',
            title: 'Licencias & Cumplimiento',
            icon: ShieldCheck,
            description: 'Soporte técnico y operativo para operar legalmente.',
            features: [
                'Asistencia en licencias iGaming',
                'Configuración por jurisdicción',
                'Estándares de seguridad y cumplimiento'
            ],
            color: 'red'
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-orange-500 text-sm font-semibold mb-6">
                            INFRAESTRUCTURA INTEGRAL
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-6 text-white leading-tight">
                            Soluciones iGaming de <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">
                                Alto Nivel
                            </span>
                        </h1>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                            Todo lo que necesitas para lanzar, operar y escalar tu casino online desde una sola plataforma tecnológica.
                        </p>
                    </motion.div>
                </div>

                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="bg-slate-900/50 border border-white/5 rounded-3xl p-8 lg:p-12 mb-24 text-center backdrop-blur-sm"
                >
                    <p className="text-2xl text-slate-200 font-light max-w-5xl mx-auto leading-relaxed">
                        "En <span className="text-white font-semibold">NovaPlay Systems</span> ofrecemos servicios integrales para operadores iGaming que buscan
                        <span className="text-orange-500"> rapidez</span>, <span className="text-purple-500">estabilidad</span> y <span className="text-blue-500">escalabilidad</span>.
                        Nuestra infraestructura cubre desde el contenido de juegos hasta la gestión operativa y financiera."
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="h-full bg-slate-900/40 border border-white/5 rounded-3xl p-8 hover:bg-slate-900/60 hover:border-orange-500/30 transition-all duration-300 relative overflow-hidden">
                                {/* Hover Glow */}
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-${service.color}-500/10 rounded-full blur-2xl -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100`} />

                                <div className={`w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 text-${service.color}-400 group-hover:scale-110 transition-transform duration-300`}>
                                    <service.icon size={28} />
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3 font-outfit">{service.title}</h3>
                                <p className="text-slate-400 mb-6 min-h-[3rem]">{service.description}</p>

                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                                            <CheckCircle2 size={16} className={`mt-0.5 text-${service.color}-500 shrink-0`} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to={service.id === 'casino' ? '/casino' : service.id === 'sportsbook' ? '/sportsbook' : '/contacto'}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-orange-500 transition-colors"
                                >
                                    {(service.id === 'casino' || service.id === 'sportsbook') ? 'Ver Detalles' : 'Solicitar Demo'}
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-24 text-center">
                    <div className="inline-flex flex-col items-center p-1 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border border-white/10 max-w-4xl mx-auto w-full">
                        <div className="bg-slate-950/80 rounded-xl p-12 w-full backdrop-blur-sm">
                            <Zap className="text-yellow-400 mx-auto mb-6" size={48} />
                            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">¿Listo para comenzar?</h2>
                            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                                Únete a la red de operadores exitosos que confían en nuestra tecnología.
                            </p>
                            <Link to="/contacto">
                                <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-full transition-all hover:shadow-[0_0_20px_rgba(234,88,12,0.5)] transform hover:-translate-y-1">
                                    Contactar Ventas
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
