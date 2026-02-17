
import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const DEMOS = [
  {
    title: "Layout Dark Casino",
    description: "Estilo elegante y premium",
    color: "from-blue-600 to-indigo-950",
    badge: "Más popular",
    videoWebm: "/cocos-casino.webm",
    videoMp4: "/cocos-casino_1.mp4"
  },
  {
    title: "Sportsbook Pro",
    description: "Optimizado para apuestas rápidas",
    color: "from-green-600 to-emerald-950",
    badge: "Nuevo",
    videoWebm: "/betplatino.webm",
    videoMp4: "/betplatino_1.mp4"
  },
  {
    title: "Light & Minimal",
    description: "Limpio y fácil de navegar",
    color: "from-orange-400 to-rose-700",
    badge: "Conversión",
    videoWebm: "/ganamos.webm",
    videoMp4: "/ganamos_1.mp4"
  }
];

const DemoGallery: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section id="layouts" className="pt-5 pb-24 bg-slate-950 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 lg:p-16 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-sm text-center mb-24"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold font-outfit mb-6 leading-[1.1]"
          >
            Diferentes Layouts, <span className="gradient-text">Una Sola Plataforma</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto"
          >
            Personaliza la apariencia de tu casino según tu marca. Ofrecemos múltiples demos listas para usar.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
          {DEMOS.map((demo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative"
            >
              {/* Phone Frame */}
              <motion.div
                onClick={() => openModal('VIDEO', {
                  title: demo.title,
                  videoWebm: demo.videoWebm,
                  videoMp4: demo.videoMp4
                })}
                whileHover={{ y: -10, rotate: -1 }}
                className="relative mx-auto w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[10px] border-slate-800 shadow-2xl overflow-hidden transition-all duration-500 cursor-pointer"
              >

                {/* Screen Content */}
                <div className={`absolute inset-0 bg-gradient-to-br ${demo.color} opacity-30`}></div>

                {/* Background Video if available */}
                {demo.videoWebm || demo.videoMp4 ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    {demo.videoWebm && <source src={demo.videoWebm} type="video/webm" />}
                    {demo.videoMp4 && <source src={demo.videoMp4} type="video/mp4" />}
                  </video>
                ) : (
                  <div className="absolute inset-0 p-5 pt-12 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center font-bold text-[10px]">Logo</div>
                      <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[9px] font-black text-white uppercase tracking-widest border border-white/5">{demo.badge}</div>
                    </div>

                    {/* Visual placeholders for various layouts */}
                    <div className="space-y-4 flex-grow">
                      <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="w-full h-32 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden"
                      >
                        <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <Play className="text-white/20 w-8 h-8" />
                      </motion.div>

                      <div className="grid grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                        ))}
                      </div>

                      <div className="w-full h-40 bg-slate-950/40 rounded-2xl border border-white/5 mt-auto p-4">
                        <div className="w-1/2 h-2 bg-white/10 rounded-full mb-3"></div>
                        <div className="w-full h-2 bg-white/10 rounded-full mb-2"></div>
                        <div className="w-3/4 h-2 bg-white/10 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Hover Play Button Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-30 backdrop-blur-[4px]">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-orange-500/40"
                  >
                    <Play size={32} fill="currentColor" className="ml-1" />
                  </motion.button>
                </div>
              </motion.div>

              <div className="mt-10 text-center">
                <h4 className="font-bold text-2xl font-outfit mb-3">{demo.title}</h4>
                <p className="text-slate-500 font-medium">{demo.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DemoGallery;
