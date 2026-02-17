import React from 'react';
import { PLANS } from '../constants';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const Pricing: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section id="plans" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold font-outfit mb-6 leading-[1.1]"
          >
            Planes a tu <span className="gradient-text">Medida</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto leading-snug"
          >
            Desde lanzamientos rápidos hasta soluciones corporativas a gran escala.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch pt-12">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2.5rem] border flex flex-col h-full transition-all duration-500 relative ${plan.isPopular
                ? 'bg-slate-900 border-orange-500/50 shadow-[0_20px_50px_rgba(249,115,22,0.15)] z-20 md:-mt-8 md:mb-8'
                : 'bg-slate-950 border-white/5 hover:border-white/20 z-10'
                }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-xl">
                  Más Popular
                </div>
              )}

              <div className="mb-10 text-center">
                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-4 font-outfit">{plan.name}</h3>
                <div className="flex justify-center items-baseline gap-1">
                  <span className="text-4xl lg:text-5xl font-black text-white">{plan.price}</span>
                </div>
              </div>

              <div className="w-full h-px bg-white/5 mb-10"></div>

              <ul className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-4 text-slate-300 group">
                    <div className="w-6 h-6 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">
                      <Check className="w-3.5 h-3.5 text-orange-500 group-hover:text-white" strokeWidth={4} />
                    </div>
                    <span className="text-base font-medium leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => openModal('LEAD', { plan: plan.name.toLowerCase() })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-[1.25rem] font-black text-lg transition-all ${plan.isPopular
                  ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
                  }`}>
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
