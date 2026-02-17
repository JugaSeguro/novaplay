import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, LucideIcon } from 'lucide-react';
import styles from './PlaceholderPage.module.css';

interface PlaceholderPageProps {
    title: string;
    icon: LucideIcon;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, icon: Icon }) => {
    return (
        <div className={styles.pageContainer}>
            {/* Animated Background Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 10, repeat: Infinity }}
                className={`${styles.blurOrb} ${styles.orbTop}`}
            />
            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 12, repeat: Infinity }}
                className={`${styles.blurOrb} ${styles.orbBottom}`}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={styles.contentWrapper}
            >
                <motion.div
                    initial={{ y: -20 }}
                    animate={{ y: 0 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className={styles.iconContainer}
                >
                    <Icon size={32} className="block md:hidden" />
                    <Icon size={48} className="hidden md:block" />
                </motion.div>

                <h1 className={styles.title}>
                    <span className={styles.gradientText}>{title}</span>
                </h1>

                <p className={styles.description}>
                    Estamos rediseñando esta sección para ofrecerte una experiencia <span className={styles.highlight}>sin precedentes</span>.
                    Nuestra plataforma evoluciona cada día.
                </p>

                <div className={styles.buttonGroup}>
                    <Link to="/" style={{ width: '100%' }}>
                        <motion.button
                            whileHover={{ scale: 1.05, x: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className={styles.backButton}
                        >
                            <ArrowLeft size={20} />
                            Volver al Inicio
                        </motion.button>
                    </Link>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={styles.notifyButton}
                    >
                        Notificarme al Lanzar
                    </motion.button>
                </div>

                <div className={styles.footer}>
                    <span className={styles.statusIcon}>
                        <motion.div
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className={styles.dot}
                        />
                        En Desarrollo
                    </span>
                    <span className={styles.separator} />
                    <span>NovaPlay v3.0</span>
                </div>
            </motion.div>
        </div>
    );
};

export default PlaceholderPage;
