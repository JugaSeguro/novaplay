import React from 'react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const Services: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section id="services" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold font-outfit mb-6 leading-[1.1]"
          >
            Servicios <span className="gradient-text">Profesionales</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto leading-snug"
          >
            Todo lo que necesitas para lanzar y escalar tu negocio de casino online en un solo lugar con tecnología de punta.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => openModal('INFO', {
                title: service.title,
                content: service.description,
                longDescription: service.longDescription,
                features: service.features,
                highlight: service.highlight,
                link: service.link
              })}
              className="group relative cursor-pointer"
            >
              {/* Card Glow Effect (placed outside to go behind the card) */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-60 transition duration-500 blur-xl"></div>

              {/* Main Card Content */}
              <div className="relative h-full p-8 bg-slate-950 border border-white/5 rounded-3xl group-hover:border-orange-500/50 transition-all z-10 flex flex-col">
                <div className="w-16 h-16 bg-orange-500/10 text-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold font-outfit mb-4 text-white leading-tight">{service.title}</h3>
                <p className="text-slate-400 leading-snug mb-6 group-hover:text-slate-200 transition-colors">
                  {service.description}
                </p>
                <div className="mt-auto text-orange-500 font-semibold flex items-center gap-2 group/btn">
                  Saber más
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
