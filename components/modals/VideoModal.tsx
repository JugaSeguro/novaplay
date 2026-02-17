import React from 'react';
import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';

interface VideoModalProps {
    title?: string;
    videoUrl?: string;
    videoWebm?: string;
    videoMp4?: string;
}

const VideoModal: React.FC<VideoModalProps> = ({ title, videoUrl, videoWebm, videoMp4 }) => {
    const { closeModal } = useModal();

    return (
        <div className="p-5 sm:p-8 lg:p-12">
            <div className="mb-6 lg:mb-8 text-center sm:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold font-outfit mb-2">{title || 'Vista Previa del Layout'}</h2>
                <p className="text-slate-400 text-sm sm:text-base">Descubre cómo interactúan tus usuarios con la plataforma.</p>
            </div>

            <div className="relative aspect-[9/16] w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] mx-auto bg-slate-950 rounded-[2.5rem] sm:rounded-[3rem] border-[8px] sm:border-[12px] border-slate-950 shadow-2xl overflow-hidden ring-1 ring-white/10">
                {/* Video with multi-source for compatibility */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    poster="/video-poster.jpg"
                    key={videoWebm || videoMp4} // Force reload when source changes
                >
                    {videoWebm && <source src={videoWebm} type="video/webm" />}
                    {videoMp4 && <source src={videoMp4} type="video/mp4" />}
                    Tu navegador no soporta el elemento de video.
                </video>

                {/* Glass Reflection Effect */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-white/10 to-transparent opacity-30"></div>
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent skew-y-[-15deg] translate-y-[-20%] pointer-events-none"></div>
            </div>

            <div className="mt-8 text-center">
                <Link
                    to="/detalles-tecnicos"
                    onClick={closeModal}
                    className="inline-block px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-bold transition-all text-sm sm:text-base"
                >
                    Más detalles técnicos
                </Link>
            </div>
        </div>
    );
};

export default VideoModal;
