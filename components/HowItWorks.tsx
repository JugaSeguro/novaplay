
import React from 'react';
import { STEPS } from '../constants';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold font-outfit mb-6 leading-[1.1]"
          >
            Tu Casino en <span className="gradient-text">3 Pasos</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto leading-snug"
          >
            Lanzar tu propio casino online nunca ha sido tan sencillo. Sigue nuestro proceso optimizado.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-[48px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-orange-500/0 via-orange-500/20 to-orange-500/0"></div>

          <div className="grid lg:grid-cols-3 gap-16 lg:gap-8 relative z-10">
            {STEPS.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-[2rem] bg-slate-950 border-2 border-white/5 flex items-center justify-center text-orange-500 mb-10 relative transition-all duration-500 group-hover:border-orange-500 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] group-hover:-translate-y-2">
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl flex items-center justify-center font-black text-sm shadow-xl border-4 border-slate-950">
                    {step.number}
                  </div>
                  <div className="transform transition-transform duration-500 group-hover:scale-110">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-6 font-outfit text-white group-hover:text-orange-500 transition-colors">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-xs text-lg font-medium italic">
                  "{step.description}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
