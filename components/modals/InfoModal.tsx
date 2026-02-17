
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import PaymentCarousel from '../PaymentCarousel';

interface InfoModalProps {
    title?: string;
    content?: React.ReactNode;
}

const InfoModal: React.FC<InfoModalProps> = ({ title: propTitle, content: propContent }) => {
    const { data, closeModal } = useModal();
    const navigate = useNavigate();

    const title = propTitle || data.title || 'Detalles del Servicio';
    const description = data.longDescription || propContent || data.content;
    const features = data.features || [];
    const highlight = data.highlight || "La solución definitiva para tu negocio de iGaming.";
    const link = data.link;

    const handleDetailsClick = () => {
        if (link) {
            closeModal();
            navigate(link);
        }
    };

    return (
        <div className="p-6 lg:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-2xl lg:text-4xl font-bold font-outfit mb-4 lg:mb-6 text-white leading-tight">{title}</h2>

            <div className="prose prose-invert max-w-none text-slate-300 space-y-6">
                {typeof description === 'string' ? (
                    <p className="text-base lg:text-lg leading-relaxed">{description}</p>
                ) : (
                    description
                )}

                {/* Show Payment Carousel if it's the payment service */}
                {title.toLowerCase().includes('pago') && (
                    <div className="my-2 lg:my-4">
                        <PaymentCarousel />
                    </div>
                )}

                {features.length > 0 && (
                    <div className="mt-6 lg:mt-8">
                        <h3 className="text-lg lg:text-xl font-bold text-white mb-3 lg:mb-4">Características principales:</h3>
                        <ul className="grid sm:grid-cols-2 gap-3 lg:gap-4 list-none pl-0">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2.5 lg:gap-3 bg-white/5 p-2.5 lg:p-3 rounded-xl border border-white/5">
                                    <span className="text-orange-500 mt-0.5 flex-shrink-0">✓</span>
                                    <span className="text-sm lg:text-base text-slate-300 leading-snug">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {link && (
                <div className="mt-8 flex justify-center">
                    <button
                        onClick={handleDetailsClick}
                        className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-orange-500/20 text-sm lg:text-base"
                    >
                        Saber más detalles
                    </button>
                </div>
            )}

            <div className="mt-8 lg:mt-10 p-5 lg:p-6 bg-orange-500/5 border border-orange-500/10 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                <p className="text-orange-500 font-medium italic relative z-10 text-base lg:text-lg">
                    "{highlight}"
                </p>
            </div>
        </div>
    );
};

export default InfoModal;
