
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
    onComplete?: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const startTime = Date.now();
        const duration = 1500; // 1.1 seconds

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const nextProgress = Math.min((elapsed / duration) * 100, 100);

            setProgress(nextProgress);

            if (nextProgress >= 100) {
                clearInterval(timer);
                setTimeout(() => {
                    setIsComplete(true);
                    onComplete?.();
                }, 200);
            }
        }, 30);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!isComplete && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.8, ease: "easeInOut" }
                    }}
                    className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
                >
                    {/* Background Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Animated Logo Container */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="mb-12"
                        >
                            <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-purple-600 rounded-3xl flex items-center justify-center font-bold text-white text-5xl shadow-2xl shadow-orange-500/20 relative group">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    N
                                </motion.div>
                                {/* Spinning border */}
                                <div className="absolute inset-[-4px] rounded-[2rem] border-2 border-orange-500/30 border-t-orange-500 animate-spin"></div>
                            </div>
                        </motion.div>

                        {/* Text and Progress */}
                        <div className="text-center flex flex-col items-center">
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-2xl font-bold font-outfit tracking-tight text-white mb-2"
                            >
                                NovaPlay<span className="text-orange-500">Systems</span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-slate-500 text-xs uppercase tracking-[0.4em] font-black mb-8"
                            >
                                Elevando el estándar
                            </motion.p>

                            {/* Progress Bar Container */}
                            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative">
                                <motion.div
                                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-500 to-purple-600"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ ease: "easeOut" }}
                                />
                            </div>

                            <motion.span
                                className="text-[10px] font-mono text-slate-600 mt-4 block"
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                CARGANDO RECURSOS... {Math.round(progress)}%
                            </motion.span>
                        </div>
                    </div>

                    {/* Floating Particles */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{
                                    x: `${Math.random() * 100}vw`,
                                    y: `${Math.random() * 100}vh`,
                                    opacity: 0
                                }}
                                animate={{
                                    y: [null, "-10vh"],
                                    opacity: [0, 0.3, 0]
                                }}
                                transition={{
                                    duration: Math.random() * 3 + 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                                className="w-1 h-1 bg-orange-500 rounded-full"
                            />
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
