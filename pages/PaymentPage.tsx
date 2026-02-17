import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Globe, Zap, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import PaymentCarousel from '../components/PaymentCarousel';

const PaymentPage: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 bg-slate-950 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 transition-colors mb-12 group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Volver al Inicio
                </Link>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Column: Heading & Intro */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-bold mb-6">
                            <CreditCard size={16} />
                            FINANZAS GLOBALES
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold font-outfit mb-8 leading-tight">
                            Métodos de Pago <br />
                            <span className="gradient-text">Globales y Conciliación</span>
                        </h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            Ofrecemos una plataforma de pagos flexible y orientada al producto, diseñada para apoyar a empresas globales que operan en múltiples jurisdicciones. Nuestros métodos se seleccionan y configuran en función de tus mercados objetivo.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <Zap className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Liquidación Instantánea</h3>
                                <p className="text-slate-400 text-sm">Transferencias y procesos optimizados para minimizar la latencia financiera.</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <ShieldCheck className="text-orange-500 mb-4" size={32} />
                                <h3 className="text-lg font-bold mb-2">Seguridad PCI-DSS</h3>
                                <p className="text-slate-400 text-sm">Protocolos de encriptación y cumplimiento normativo de nivel bancario.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Detailed Regions */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                            <h2 className="text-2xl font-bold font-outfit mb-6 flex items-center gap-3">
                                <Globe className="text-orange-500" />
                                Cobertura por Región
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-orange-500 font-bold mb-2 uppercase text-xs tracking-widest">UE y EMEA</h4>
                                    <p className="text-slate-300 leading-relaxed">
                                        Visa, Mastercard, PayPal, Apple Pay, Google Pay, SEPA Instant, iDEAL, Bancontact, Sofort, Giropay, Klarna, Bizum, BLIK, Cartes Bancaires
                                    </p>
                                </div>
                                <div className="h-px bg-white/5" />
                                <div>
                                    <h4 className="text-orange-500 font-bold mb-2 uppercase text-xs tracking-widest">Estados Unidos y Canadá</h4>
                                    <p className="text-slate-300 leading-relaxed">
                                        Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, Google Pay, Amazon Pay, ACH/RTP, Interac, Affirm, Klarna
                                    </p>
                                </div>
                                <div className="h-px bg-white/5" />
                                <div>
                                    <h4 className="text-orange-500 font-bold mb-2 uppercase text-xs tracking-widest">LATAM</h4>
                                    <p className="text-slate-300 leading-relaxed">
                                        Visa, Mastercard, Mercado Pago, Pix, PicPay, Nequi, OXXO Pay, PagoFácil, Rapipago, Ualá
                                    </p>
                                </div>
                                <div className="h-px bg-white/5" />
                                <div>
                                    <h4 className="text-orange-500 font-bold mb-2 uppercase text-xs tracking-widest">Cripto y Carteras Digitales</h4>
                                    <p className="text-slate-300 leading-relaxed">
                                        Bitcoin, Ethereum, USDC, carteras cripto, transferencias de cartera a cartera
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Full Width Carousel */}
                <div className="mt-24">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold font-outfit mb-4">Integraciones Soportadas</h2>
                        <p className="text-slate-400">Conectamos con los principales proveedores de servicios de pago del mundo.</p>
                    </div>
                    <PaymentCarousel />
                </div>

                {/* Conciliation Section */}
                <div className="mt-24 bg-gradient-to-br from-orange-500/10 to-purple-500/10 border border-white/10 rounded-[40px] p-12 lg:p-20 relative overflow-hidden">
                    <div className="relative z-10 max-w-4xl">
                        <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-8">Conciliación y Gestión de Cuentas</h2>
                        <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                            <p>
                                Más allá de la aceptación de pagos, ofrecemos servicios de conciliación para garantizar que todas las cuentas, saldos y liquidaciones se mantengan precisos y actualizados.
                            </p>
                            <p>
                                Esto incluye conciliación automatizada a nivel de transacción entre PSPs, carteras, bancos y monedas; detección de discrepancias por liquidaciones fallidas o diferencias de tipo de cambio; y reporting estructurado alineado con las necesidades financieras y de cumplimiento normativo.
                            </p>
                            <p className="text-orange-500 font-bold">
                                Se admiten todas las divisas principales y secundarias, lo que permite la liquidación global con total visibilidad y control operativo.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
