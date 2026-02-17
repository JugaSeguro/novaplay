import React from 'react';
import { motion } from 'framer-motion';
import { Cookie, Shield, Activity, Settings, BarChart, Megaphone, Info } from 'lucide-react';

const CookiesPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-indigo-400 text-sm font-semibold mb-6">
                            PREFERENCIAS
                        </span>
                        <h1 className="text-3xl lg:text-5xl font-bold font-outfit mb-6 text-white leading-tight">
                            Política de Cookies
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                            Controla cómo utilizamos las cookies en nuestro sitio web.
                        </p>
                    </motion.div>
                </div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
                >
                    <div className="prose prose-invert prose-lg max-w-none">

                        <div className="flex items-start gap-4 mb-8 p-4 bg-slate-800/50 rounded-xl border border-white/5">
                            <Info className="text-indigo-500 flex-shrink-0 mt-1" size={24} />
                            <p className="text-slate-300 text-base m-0">
                                En <strong>NovaPlay Systems</strong>, utilizamos cookies y tecnologías similares para garantizar el correcto funcionamiento de nuestro sitio web, mejorar la experiencia del usuario y analizar el uso de nuestros servicios. Esta página te permite conocer qué tipos de cookies utilizamos y gestionar tus preferencias.
                            </p>
                        </div>

                        <Section number="1" title="¿Qué son las Cookies?">
                            <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Permiten reconocer tu navegador y recordar información relevante para mejorar la navegación.</p>
                        </Section>

                        <Section number="2" title="Tipos de Cookies que Utilizamos">

                            <CookieType
                                title="Cookies Necesarias"
                                icon={Shield}
                                description="Estas cookies son esenciales para el funcionamiento del sitio web y no pueden desactivarse."
                                items={['Seguridad del sitio', 'Navegación correcta', 'Acceso a áreas protegidas']}
                            />

                            <CookieType
                                title="Cookies de Rendimiento"
                                icon={Activity}
                                description="Nos ayudan a entender cómo los usuarios interactúan con el sitio web."
                                items={['Medición de tráfico y uso', 'Identificación de errores', 'Mejora del rendimiento general']}
                            />
                            <p className="text-sm text-slate-500 italic ml-14 mb-6">📌 Toda la información recopilada es anónima.</p>

                            <CookieType
                                title="Cookies de Funcionalidad"
                                icon={Settings}
                                description="Permiten recordar preferencias del usuario:"
                                items={['Idioma seleccionado', 'Configuración regional', 'Preferencias de visualización']}
                            />

                            <CookieType
                                title="Cookies de Análisis"
                                icon={BarChart}
                                description="Utilizadas para analizar el comportamiento de navegación y optimizar la experiencia:"
                                items={['Páginas más visitadas', 'Tiempo de permanencia', 'Patrones de navegación']}
                            />

                            <CookieType
                                title="Cookies de Marketing"
                                icon={Megaphone}
                                description="Pueden utilizarse para mostrar contenido relevante o medir la efectividad de campañas:"
                                items={['Publicidad contextual', 'Métricas de conversión', 'Optimización de campañas']}
                            />
                            <p className="text-sm text-slate-500 italic ml-14 mb-6">📌 Estas cookies solo se activan con tu consentimiento.</p>

                        </Section>

                        <Section number="3" title="Gestión de Preferencias">
                            <p>Puedes gestionar tus preferencias de cookies de las siguientes formas:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>A través del banner o modal de cookies</li>
                                <li>Desde esta página de preferencias</li>
                                <li>Mediante la configuración de tu navegador</li>
                            </ul>
                            <p className="mt-2 text-slate-400">Los cambios se aplicarán a futuras visitas.</p>
                        </Section>

                        <Section number="4" title="Cookies de Terceros">
                            <p>Algunas cookies pueden ser gestionadas por proveedores externos, como herramientas de analítica o servicios integrados. Estos proveedores tienen sus propias políticas de privacidad y cookies.</p>
                            <p className="mt-2 text-slate-400">NovaPlay Systems no controla directamente el uso de cookies de terceros.</p>
                        </Section>

                        <Section number="5" title="Duración de las Cookies">
                            <p>Las cookies pueden ser:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li><strong>De sesión:</strong> se eliminan al cerrar el navegador</li>
                                <li><strong>Persistentes:</strong> permanecen en el dispositivo durante un período definido</li>
                            </ul>
                        </Section>

                        <Section number="6" title="Cambios en esta Política">
                            <p>Podemos actualizar esta página para reflejar cambios legales o técnicos. Cualquier modificación será publicada aquí.</p>
                        </Section>

                        <Section number="7" title="Contacto">
                            <p>Si tienes preguntas sobre el uso de cookies o tus preferencias, puedes contactarnos a través de nuestros canales oficiales.</p>
                        </Section>

                        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-500 text-center">
                            <p>El uso de cookies no esenciales está sujeto a tu consentimiento y puede ser modificado en cualquier momento.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const Section: React.FC<{ number: string; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
    <div className="mb-10">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 text-indigo-500 text-sm font-bold border border-white/5">
                {number}
            </span>
            {title}
        </h3>
        <div className="text-slate-400 leading-relaxed pl-11">
            {children}
        </div>
    </div>
);

const CookieType: React.FC<{ title: string; icon: React.ElementType; description: string; items: string[] }> = ({ title, icon: Icon, description, items }) => (
    <div className="mb-6 bg-slate-800/30 p-6 rounded-2xl border border-white/5">
        <h4 className="text-white font-bold mb-3 flex items-center gap-3 text-lg">
            <Icon size={20} className="text-indigo-400" />
            {title}
        </h4>
        <p className="text-slate-400 mb-4 ml-8">{description}</p>
        <ul className="list-disc pl-14 space-y-1 text-slate-400">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    </div>
);

export default CookiesPage;
