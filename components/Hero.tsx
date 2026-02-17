import React from 'react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const { openModal } = useModal();

  return (
    <section className={styles.hero}>
      {/* Background Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity }}
        className={`${styles.blurOrb} ${styles.orb1}`}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className={`${styles.blurOrb} ${styles.orb2}`}
      />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Header Section (Title & Badge) - Always first on mobile and desktop top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.textContent}
          >
            <div className={styles.badge}>
              LA PLATAFORMA N°1 EN LATAM
            </div>
            <h1 className={styles.title}>
              <span className="block md:inline lg:block">Crea tu casino online</span>
              <span className="block md:inline lg:block">con <span className={styles.gradientText}>licencia incluida</span></span>
            </h1>
            <p className={styles.description}>
              Plataforma integral para crear y operar casinos online con tecnología de vanguardia, sistemas de pago y soporte 24/7 incluidos.
            </p>
            <div className={styles.buttonGroup}>
              <motion.button
                onClick={() => openModal('LEAD', { plan: 'custom' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.primaryButton}
              >
                Solicitar propuesta
              </motion.button>
              <motion.button
                onClick={() => openModal('VIDEO', {
                  title: 'NovaPlay Demo',
                  videoWebm: '/demo-casino.webm',
                  videoMp4: '/demo-casino.mp4'
                })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.secondaryButton}
              >
                Ver demo
              </motion.button>
            </div>
          </motion.div>

          {/* Video Device Container - Second on mobile, remains grid item on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className={styles.videoWrapper}
          >
            <motion.div
              onClick={() => openModal('VIDEO', {
                title: 'NovaPlay Demo',
                videoWebm: '/demo-casino.webm',
                videoMp4: '/demo-casino.mp4'
              })}
              whileHover={{ scale: 1.02 }}
              className={styles.deviceFrame}
            >
              <div className={styles.videoContainer}>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={styles.video}
                  poster="/video-poster.jpg"
                >
                  <source src="/demo-casino.webm" type="video/webm" />
                  <source src="/demo-casino.mp4" type="video/mp4" />
                  Tu navegador no soporta el elemento de video.
                </video>
              </div>

              <div className={styles.playOverlay}>
                <div className={styles.playIcon}>
                  <div className={styles.playTriangle}></div>
                </div>
              </div>
              <div className={styles.reflection}></div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`${styles.floatingBadge} ${styles.badgeTopRight}`}
            >
              <div className={styles.badgeTitle}>100% Mobile Ready</div>
              <div className={styles.badgeSubtitle}>Apps iOS & Android Nativas</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className={`${styles.floatingBadge} ${styles.badgeBottomLeft}`}
            >
              <div className={`${styles.badgeTitle} ${styles.badgeTitleIndigo}`}>+10,000 Juegos</div>
              <div className={styles.badgeSubtitle}>Los mejores proveedores</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
