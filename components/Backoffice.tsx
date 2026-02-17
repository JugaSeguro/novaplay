import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Play, CheckCircle2, BarChart3, Users, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const data = [
  { name: 'Lun', revenue: 4200 },
  { name: 'Mar', revenue: 3800 },
  { name: 'Mie', revenue: 6000 },
  { name: 'Jue', revenue: 4780 },
  { name: 'Vie', revenue: 8890 },
  { name: 'Sab', revenue: 11390 },
  { name: 'Dom', revenue: 9490 },
];

const Backoffice: React.FC = () => {
  const { openModal } = useModal();

  const features = [
    { title: 'Gestión de roles y agentes multinivel', icon: <Users size={18} /> },
    { title: 'Analítica avanzada y KPIs en tiempo real', icon: <BarChart3 size={18} /> },
    { title: 'Control de riesgos y prevención de fraude', icon: <ShieldCheck size={18} /> },
    { title: 'Configuración dinámica de bonos y promociones', icon: <CheckCircle2 size={18} /> }
  ];

  return (
    <section id="backoffice" className="py-24 overflow-hidden relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 mb-16 lg:mb-0"
          >
            <h2 className="text-4xl lg:text-5xl font-bold font-outfit mb-8 leading-[1.1]">
              Control <span className="gradient-text">Total</span> de tu Operación
            </h2>
            <p className="text-slate-400 text-xl mb-10 leading-snug">
              Toma el control con nuestro panel centralizado de última generación. Gestiona cada aspecto de tu casino con una interfaz diseñada para la eficiencia.
            </p>

            <div className="space-y-6 mb-12">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <span className="text-slate-300 font-medium text-lg">{feature.title}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                onClick={() => openModal('VIDEO', {
                  title: 'Backoffice NovaPlay',
                  videoWebm: '/backoffice.webm',
                  videoMp4: '/backoffice.mp4'
                })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-orange-500/25"
              >
                Explorar Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => openModal('VIDEO', {
                  title: 'Tour del Sistema',
                  videoWebm: '/backoffice.webm',
                  videoMp4: '/backoffice.mp4'
                })}
                className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-sm"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                Ver Video
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative group"
          >
            {/* Glow behind the dashboard */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-orange-500/20 to-purple-600/20 blur-[100px] opacity-50 rounded-full"></div>

            <div className="relative bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden transition-all duration-500 group-hover:border-white/20">
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Browser Header */}
                <div className="bg-slate-800/80 p-5 border-b border-white/5 flex items-center justify-between backdrop-blur-md">
                  <div className="flex gap-2.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-red-500/40"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/40"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-green-500/40"></div>
                  </div>
                  <div className="px-6 py-1 bg-white/5 rounded-full border border-white/5 text-[11px] text-slate-500 font-medium tracking-wide">
                    dashboard.novaplay.sys
                  </div>
                  <div className="w-5 h-5 text-slate-600">
                    <BarChart3 size={18} />
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-10">
                  <div className="flex items-center justify-between mb-10">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-1">Ingresos Semanales</h4>
                      <div className="text-4xl font-black text-white">$42,930.00 <span className="text-xs text-slate-500 font-normal ml-1">USD</span></div>
                    </div>
                    <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-bold rounded-2xl">
                      +12.4%
                    </div>
                  </div>

                  <div className="h-[280px] w-full group/chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis
                          dataKey="name"
                          stroke="#475569"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          tick={{ dy: 10 }}
                        />
                        <YAxis
                          stroke="#475569"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          tick={{ dx: -10 }}
                        />
                        <Tooltip
                          cursor={{ stroke: '#f97316', strokeWidth: 2 }}
                          contentStyle={{
                            backgroundColor: 'rgba(15, 23, 42, 0.9)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '16px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                          }}
                          itemStyle={{ color: '#f97316', fontWeight: 'bold' }}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#f97316"
                          strokeWidth={4}
                          fillOpacity={1}
                          fill="url(#colorRev)"
                          animationDuration={2000}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Backoffice;
