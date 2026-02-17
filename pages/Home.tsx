
import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Backoffice from '../components/Backoffice';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import CTASection from '../components/CTASection';
import DemoGallery from '../components/DemoGallery';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <Hero />

            {/* About Section Short */}
            <section className="pt-10 pb-5 bg-slate-950 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-12 lg:p-20 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-sm text-center"
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-6 block"
                        >
                            ¿QUÉ ES NOVAPLAY?
                        </motion.span>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl lg:text-5xl font-outfit text-white max-w-5xl mx-auto leading-[1.1] font-bold"
                        >
                            Somos el socio tecnológico líder que permite a emprendedores <span className="text-orange-500">lanzar casinos online</span> competitivos y seguros en tiempo récord.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <DemoGallery />
            <Services />
            <Backoffice />
            <HowItWorks />
            <Pricing />
            <CTASection />
        </motion.div>
    );
};

export default Home;
