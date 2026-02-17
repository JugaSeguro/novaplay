import React from 'react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const Hero: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="blur-circle w-[600px] h-[600px] bg-blue-600 top-[-300px] left-[-300px]"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="blur-circle w-[600px] h-[600px] bg-purple-600 bottom-[-300px] right-[-300px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="inline-block px-4 py-1.5 mb-6 border border-white/10 rounded-full bg-white/5 text-orange-500 text-sm font-semibold tracking-wide backdrop-blur-sm">
              LA PLATAFORMA N°1 EN LATAM
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold font-outfit mb-6 leading-tight">
              Crea tu casino online con <span className="gradient-text">licencia incluida</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
              Plataforma integral para crear y operar casinos online con tecnología de vanguardia, sistemas de pago y soporte 24/7 incluidos.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <motion.button
                onClick={() => openModal('LEAD', { plan: 'custom' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-lg transition-all shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                Solicitar propuesta
              </motion.button>
              <motion.button
                onClick={() => {
                  const el = document.getElementById('layouts');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg transition-all backdrop-blur-sm"
              >
                Ver layouts
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Phone Mockup Hero */}
            <motion.div
              onClick={() => openModal('VIDEO', { title: 'NovaPlay Demo' })}
              whileHover={{ scale: 1.02 }}
              className="relative mx-auto w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[10px] border-slate-950 shadow-[0_0_50px_rgba(249,115,22,0.2)] overflow-hidden cursor-pointer group"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-950 rounded-b-3xl z-30"></div>

              {/* Play Overlay */}
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-all z-20 flex items-center justify-center">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all shadow-2xl">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                </div>
              </div>

              {/* Simulated UI Content */}
              <div className="absolute inset-0 bg-slate-950 p-4 pt-12 overflow-hidden">
                {/* ... rest of the content (shortened for clarity but keep structure) ... */}
                <div className="flex justify-between items-center mb-6">
                  <div className="w-8 h-8 rounded-lg bg-white/5"></div>
                  <div className="px-3 py-1 bg-orange-500/10 text-orange-500 text-[10px] font-bold rounded-full">LIVE NOW</div>
                </div>

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="w-full h-36 bg-gradient-to-br from-orange-500 to-purple-600 rounded-2xl mb-6 p-4 flex flex-col justify-end shadow-lg"
                >
                  <div className="text-[10px] font-bold text-white/70 tracking-widest">BONO BIENVENIDA</div>
                  <div className="text-2xl font-black text-white italic">100% EXTRA</div>
                  <div className="text-[10px] text-white/80 mt-1">HASTA $500 USD</div>
                </motion.div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="h-28 bg-slate-800/50 border border-white/5 rounded-xl block p-2"
                    >
                      <div className="w-full h-full bg-slate-800 rounded-lg animate-pulse"></div>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-slate-900 border border-white/5 rounded-2xl p-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Tu Saldo</div>
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xl font-bold flex items-baseline gap-1">
                    <span className="text-orange-500 text-sm">$</span>
                    <span>12,450.00</span>
                  </div>
                </div>
              </div>

              {/* Glass reflection overlay */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/5 to-white/0 z-20"></div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-4 bg-slate-900/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl z-40"
            >
              <div className="text-orange-500 font-bold text-lg">100% Mobile Ready</div>
              <div className="text-xs text-slate-400 mt-1">Apps iOS & Android Nativas</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 -left-10 bg-slate-900/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl z-40"
            >
              <div className="text-indigo-400 font-bold text-lg">+10,000 Juegos</div>
              <div className="text-xs text-slate-400 mt-1">Los mejores proveedores</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
