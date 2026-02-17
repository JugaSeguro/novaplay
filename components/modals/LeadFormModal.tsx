
import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeadFormModalProps {
    initialPlan?: string;
}

const LeadFormModal: React.FC<LeadFormModalProps> = ({ initialPlan = '' }) => {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        plan: initialPlan || 'basic'
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            // Prepare data with better formatting for the email
            const payload = {
                _subject: `Nuevo Lead NovaPlay: ${formData.plan.toUpperCase()} - ${formData.name}`,
                "Nombre del Cliente": formData.name,
                "Correo Electrónico": formData.email,
                "Teléfono / WhatsApp": formData.phone,
                "Plan Seleccionado": formData.plan,
                email: formData.email, // Required by Formspree for Reply-To
            };

            const response = await fetch('https://formspree.io/f/mqedbjnv', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setSubmitted(true);
            } else {
                const data = await response.json();
                setSubmitError(data.error || 'Ocurrió un error al enviar el formulario.');
            }
        } catch (error) {
            setSubmitError('Error de conexión. Por favor, intenta de nuevo o contáctanos por Telegram.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="p-12 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <CheckCircle2 size={40} />
                </motion.div>
                <h3 className="text-3xl font-bold font-outfit mb-4">¡Solicitud Enviada!</h3>
                <p className="text-slate-400 text-lg mb-8">
                    Nuestro equipo se pondrá en contacto contigo en menos de 24 horas.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="https://t.me/brancafest"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all"
                    >
                        <Send size={20} />
                        Contactar por Telegram
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 lg:p-12">
            <div className="mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold font-outfit mb-3">Empieza tu <span className="gradient-text">Proyecto</span></h2>
                <p className="text-slate-400">Déjanos tus datos y un experto te asesorará en todo el proceso.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {submitError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-center text-sm">
                        {submitError}
                    </div>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-400 ml-1">Nombre Completo</label>
                        <input
                            required
                            name="name"
                            disabled={isSubmitting}
                            type="text"
                            placeholder="Ej. Juan Pérez"
                            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 focus:border-orange-500 focus:outline-none transition-all disabled:opacity-50"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-400 ml-1">Correo Electrónico</label>
                        <input
                            required
                            name="email"
                            disabled={isSubmitting}
                            type="email"
                            placeholder="juan@ejemplo.com"
                            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 focus:border-orange-500 focus:outline-none transition-all disabled:opacity-50"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-400 ml-1">Teléfono / WhatsApp</label>
                        <input
                            required
                            name="phone"
                            disabled={isSubmitting}
                            type="tel"
                            placeholder="+1 234 567 890"
                            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 focus:border-orange-500 focus:outline-none transition-all disabled:opacity-50"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-400 ml-1">Producto de Interés</label>
                        <select
                            name="plan"
                            disabled={isSubmitting}
                            className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-5 py-4 focus:border-orange-500 focus:outline-none transition-all appearance-none disabled:opacity-50"
                            value={formData.plan}
                            onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                        >
                            <option value="basic">Plan Basic - Lanzamiento</option>
                            <option value="pro">Plan Pro - Crecimiento</option>
                            <option value="enterprise">Plan Enterprise - Escala</option>
                            <option value="custom">Solución Personalizada</option>
                        </select>
                    </div>
                </div>

                <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white rounded-2xl font-black text-xl shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center gap-3 group disabled:opacity-50 disabled:active:scale-100"
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Enviando...
                        </>
                    ) : (
                        <>
                            Enviar Solicitud
                            <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                    )}
                </button>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 border-t border-white/5 text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
                        <Mail size={18} />
                        contact@novaplay.lat
                    </div>
                </div>
            </form>
        </div>
    );
};

export default LeadFormModal;
