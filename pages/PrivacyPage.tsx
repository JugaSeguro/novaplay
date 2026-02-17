import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ShieldCheck, Eye, Database, Globe, Scale } from 'lucide-react';

const PrivacyPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-blue-400 text-sm font-semibold mb-6">
                            PRIVACIDAD
                        </span>
                        <h1 className="text-3xl lg:text-5xl font-bold font-outfit mb-6 text-white leading-tight">
                            Política de Privacidad
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                            Comprometidos con la protección y el uso responsable de la información.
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
                            <Lock className="text-blue-500 flex-shrink-0 mt-1" size={24} />
                            <p className="text-slate-300 text-base m-0">
                                En <strong>NovaPlay Systems</strong>, la privacidad y la seguridad de la información son una prioridad. Esta Política de Privacidad describe cómo recopilamos, utilizamos y protegemos los datos personales en relación con el uso de nuestros servicios.
                            </p>
                        </div>

                        <Section number="1" title="Información que Recopilamos">
                            <p>Podemos recopilar los siguientes tipos de información:</p>

                            <h4 className="text-white font-bold mt-4 mb-2 flex items-center gap-2"><Eye size={16} className="text-blue-400" /> Información de Contacto</h4>
                            <ul className="list-disc pl-6 space-y-1 text-slate-400">
                                <li>Nombre y apellido</li>
                                <li>Dirección de correo electrónico</li>
                                <li>Empresa y cargo</li>
                                <li>Datos de contacto comercial</li>
                            </ul>

                            <h4 className="text-white font-bold mt-4 mb-2 flex items-center gap-2"><Database size={16} className="text-blue-400" /> Información Técnica</h4>
                            <ul className="list-disc pl-6 space-y-1 text-slate-400">
                                <li>Dirección IP</li>
                                <li>Tipo de navegador y dispositivo</li>
                                <li>Datos de uso y navegación</li>
                                <li>Registros técnicos y de seguridad</li>
                            </ul>

                            <h4 className="text-white font-bold mt-4 mb-2 flex items-center gap-2"><ShieldCheck size={16} className="text-blue-400" /> Información Operativa</h4>
                            <p className="text-slate-400">
                                En el contexto de nuestros servicios B2B, podemos procesar datos relacionados con la operación técnica de las plataformas, siempre bajo instrucciones del cliente.
                            </p>
                        </Section>

                        <Section number="2" title="Uso de la Información">
                            <p>La información recopilada se utiliza para:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Proveer y mantener nuestros servicios</li>
                                <li>Gestionar solicitudes comerciales</li>
                                <li>Mejorar la experiencia del sitio web</li>
                                <li>Cumplir obligaciones legales y regulatorias</li>
                                <li>Garantizar la seguridad y estabilidad de la plataforma</li>
                            </ul>
                        </Section>

                        <Section number="3" title="Base Legal para el Tratamiento">
                            <p>Tratamos los datos personales sobre la base de:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Ejecución de contratos</li>
                                <li>Consentimiento del usuario</li>
                                <li>Cumplimiento de obligaciones legales</li>
                                <li>Intereses legítimos relacionados con la seguridad y mejora del servicio</li>
                            </ul>
                        </Section>

                        <Section number="4" title="Compartición de Información">
                            <p className="text-slate-300 font-semibold">NovaPlay Systems no vende ni comercializa datos personales.</p>
                            <p>Podemos compartir información únicamente con:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Proveedores tecnológicos necesarios para la prestación del servicio</li>
                                <li>Autoridades competentes cuando sea legalmente requerido</li>
                            </ul>
                            <p className="mt-2 text-slate-400">Siempre bajo acuerdos de confidencialidad y protección de datos.</p>
                        </Section>

                        <Section number="5" title="Protección y Seguridad de los Datos">
                            <p>Implementamos medidas técnicas y organizativas razonables para proteger la información contra accesos no autorizados, pérdida o uso indebido.</p>
                            <p className="mt-2 text-slate-400 italic">Sin embargo, ningún sistema es completamente infalible, por lo que no se garantiza una seguridad absoluta.</p>
                        </Section>

                        <Section number="6" title="Retención de Datos">
                            <p>Conservamos los datos personales únicamente durante el tiempo necesario para cumplir con los fines para los que fueron recopilados o según lo exija la ley aplicable.</p>
                        </Section>

                        <Section number="7" title="Derechos del Usuario">
                            <p>Dependiendo de la legislación aplicable, los usuarios pueden tener derecho a:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Acceder a sus datos personales</li>
                                <li>Solicitar la corrección o actualización</li>
                                <li>Solicitar la eliminación</li>
                                <li>Limitar u oponerse al tratamiento</li>
                                <li>Retirar el consentimiento cuando aplique</li>
                            </ul>
                            <p className="mt-4 text-slate-400">Las solicitudes pueden realizarse a través de nuestros canales oficiales de contacto.</p>
                        </Section>

                        <Section number="8" title="Cookies y Tecnologías Similares">
                            <p>Nuestro sitio web puede utilizar cookies y tecnologías similares para:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Mejorar la funcionalidad del sitio</li>
                                <li>Analizar el uso y rendimiento</li>
                                <li>Recordar preferencias del usuario</li>
                            </ul>
                            <p className="mt-2 text-slate-400">Puedes gestionar las preferencias de cookies desde tu navegador o mediante las herramientas disponibles en el sitio.</p>
                        </Section>

                        <Section number="9" title="Transferencias Internacionales">
                            <p>Dado el carácter global de nuestros servicios, los datos pueden ser procesados en distintos países, siempre garantizando niveles adecuados de protección conforme a la normativa aplicable.</p>
                        </Section>

                        <Section number="10" title="Cambios a esta Política">
                            <p>NovaPlay Systems se reserva el derecho de modificar esta Política de Privacidad en cualquier momento. Las actualizaciones serán publicadas en esta página.</p>
                        </Section>

                        <Section number="11" title="Contacto">
                            <p>Para consultas relacionadas con esta Política de Privacidad o el tratamiento de datos personales, puedes contactarnos a través de nuestros canales oficiales.</p>
                        </Section>

                        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-500 text-center">
                            <p>Esta Política de Privacidad tiene carácter informativo y no sustituye acuerdos contractuales específicos firmados con nuestros clientes.</p>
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
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 text-blue-500 text-sm font-bold border border-white/5">
                {number}
            </span>
            {title}
        </h3>
        <div className="text-slate-400 leading-relaxed pl-11">
            {children}
        </div>
    </div>
);

export default PrivacyPage;
