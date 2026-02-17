import React from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, Scale } from 'lucide-react';

const TermsPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-24 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-slate-800/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-slate-400 text-sm font-semibold mb-6">
                            LEGAL
                        </span>
                        <h1 className="text-3xl lg:text-5xl font-bold font-outfit mb-6 text-white leading-tight">
                            Términos y Condiciones de Uso
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                            Marco legal que regula el acceso y uso de los servicios de NovaPlay Systems.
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
                            <Scale className="text-orange-500 flex-shrink-0 mt-1" size={24} />
                            <p className="text-slate-300 text-base m-0">
                                El presente documento establece los Términos y Condiciones de Uso aplicables a los servicios, plataformas, software y soluciones tecnológicas proporcionadas por <strong>NovaPlay Systems</strong>. Al acceder, utilizar o contratar cualquiera de nuestros servicios, el cliente acepta cumplir con los términos aquí descritos.
                            </p>
                        </div>

                        <Section number="1" title="Alcance de los Servicios">
                            <p>NovaPlay Systems proporciona soluciones tecnológicas orientadas al sector iGaming, incluyendo, entre otros:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Plataformas de casino online y apuestas deportivas</li>
                                <li>Integraciones vía API</li>
                                <li>Backoffice y herramientas de gestión</li>
                                <li>Soluciones de pago y conciliación</li>
                                <li>Soporte técnico y operativo</li>
                            </ul>
                            <p className="mt-4 text-slate-400 italic">
                                NovaPlay Systems actúa exclusivamente como proveedor tecnológico y no opera casinos ni acepta apuestas directamente.
                            </p>
                        </Section>

                        <Section number="2" title="Responsabilidad del Operador">
                            <p>El cliente u operador es el único responsable de:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Obtener y mantener las licencias requeridas en su jurisdicción</li>
                                <li>Cumplir con leyes y regulaciones locales aplicables</li>
                                <li>Gestionar la relación con los usuarios finales</li>
                                <li>Implementar políticas de juego responsable, KYC y AML</li>
                                <li>El contenido, promociones y operaciones de su plataforma</li>
                            </ul>
                            <p className="mt-4 text-slate-400">
                                NovaPlay Systems no asume responsabilidad por el uso final de la plataforma por parte de terceros.
                            </p>
                        </Section>

                        <Section number="3" title="Uso Aceptable de la Plataforma">
                            <p>El uso de los servicios debe realizarse de forma legítima y conforme a la legislación vigente. Queda estrictamente prohibido:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Utilizar la plataforma para actividades ilegales o fraudulentas</li>
                                <li>Manipular resultados, datos o flujos de juego</li>
                                <li>Acceder sin autorización a sistemas, APIs o datos</li>
                                <li>Revender o sublicenciar los servicios sin consentimiento previo</li>
                            </ul>
                            <p className="mt-4 text-slate-400">
                                El incumplimiento podrá resultar en la suspensión o terminación del servicio.
                            </p>
                        </Section>

                        <Section number="4" title="Propiedad Intelectual">
                            <p>Todo el software, documentación, interfaces, diseños y desarrollos proporcionados por NovaPlay Systems son propiedad intelectual de la empresa o de sus respectivos licenciantes.</p>
                            <p>El cliente recibe únicamente un derecho de uso limitado, no exclusivo y no transferible, conforme al contrato comercial acordado.</p>
                        </Section>

                        <Section number="5" title="Disponibilidad del Servicio">
                            <p>NovaPlay Systems trabaja para ofrecer un servicio estable y de alta disponibilidad; sin embargo:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>No se garantiza operación ininterrumpida</li>
                                <li>Podrán realizarse mantenimientos programados</li>
                                <li>Pueden ocurrir interrupciones por causas externas</li>
                            </ul>
                            <p className="mt-4 text-slate-400">
                                La empresa no será responsable por pérdidas derivadas de interrupciones fuera de su control razonable.
                            </p>
                        </Section>

                        <Section number="6" title="Seguridad y Protección de Datos">
                            <p>Implementamos medidas técnicas y organizativas orientadas a proteger la información y la integridad de la plataforma. El cliente es responsable de:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Proteger sus credenciales de acceso</li>
                                <li>Gestionar correctamente los permisos internos</li>
                                <li>Cumplir con normativas de protección de datos aplicables</li>
                            </ul>
                        </Section>

                        <Section number="7" title="Integraciones de Terceros">
                            <p>Algunos servicios pueden depender de proveedores externos (juegos, pagos, streaming, etc.). NovaPlay Systems no controla ni garantiza la disponibilidad o desempeño de dichos servicios de terceros.</p>
                        </Section>

                        <Section number="8" title="Limitación de Responsabilidad">
                            <p>En la máxima medida permitida por la ley, NovaPlay Systems no será responsable por:</p>
                            <ul className="list-disc pl-6 space-y-2 text-slate-400">
                                <li>Pérdidas económicas indirectas</li>
                                <li>Daños derivados del uso de la plataforma</li>
                                <li>Incumplimientos regulatorios del operador</li>
                                <li>Decisiones comerciales del cliente</li>
                            </ul>
                        </Section>

                        <Section number="9" title="Modificaciones de los Términos">
                            <p>NovaPlay Systems se reserva el derecho de actualizar estos términos en cualquier momento. Las modificaciones serán publicadas en esta página y entrarán en vigor desde su publicación.</p>
                        </Section>

                        <Section number="10" title="Legislación Aplicable">
                            <p>Estos términos se rigen por la legislación aplicable según el acuerdo comercial entre las partes, sin perjuicio de normativas locales que resulten obligatorias.</p>
                        </Section>

                        <Section number="11" title="Contacto Legal">
                            <p>Para consultas relacionadas con estos Términos y Condiciones, puedes contactar a nuestro equipo legal o comercial a través de los canales oficiales.</p>
                        </Section>

                        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-slate-500 text-center">
                            <p>Este documento tiene carácter informativo y no sustituye los acuerdos contractuales específicos firmados entre NovaPlay Systems y sus clientes.</p>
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
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800 text-orange-500 text-sm font-bold border border-white/5">
                {number}
            </span>
            {title}
        </h3>
        <div className="text-slate-400 leading-relaxed pl-11">
            {children}
        </div>
    </div>
);

export default TermsPage;
