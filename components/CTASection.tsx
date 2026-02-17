import React from 'react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const CTASection: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-purple-600/5"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-12 lg:p-24 bg-slate-900/40 border border-white/10 rounded-[4rem] shadow-3xl backdrop-blur-xl relative overflow-hidden"
        >
          {/* Animated background decoration */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-orange-500/10 blur-[120px] rounded-full"
          ></motion.div>

          <h2 className="text-4xl lg:text-6xl font-black font-outfit mb-8 leading-tight">
            ¿Listo para <span className="gradient-text">Liderar</span> el mercado?
          </h2>
          <p className="text-slate-300 text-xl mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
            Habla con nuestro equipo de expertos hoy mismo y lanza tu plataforma en tiempo récord con la tecnología más avanzada de la industria.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              onClick={() => openModal('LEAD', { plan: 'custom' })}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(249, 115, 22, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-12 py-5 bg-orange-500 text-white rounded-[1.5rem] font-black text-xl transition-all"
            >
              Solicitar Propuesta
            </motion.button>
            <motion.button
              onClick={() => openModal('LEAD', { plan: 'custom' })}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-12 py-5 bg-white/5 text-white border border-white/10 rounded-[1.5rem] font-black text-xl backdrop-blur-sm transition-all"
            >
              Agendar Demo
            </motion.button>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-10 text-slate-500 font-medium tracking-wide"
          >
            Soporte consultivo especializado disponible 24/7.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
