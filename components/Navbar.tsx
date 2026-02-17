import React from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const { openModal } = useModal();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.flexWrapper}>
          <Link to="/" className={styles.logo}>
            <div className={styles.logoIcon}>N</div>
            <span className={styles.logoText}>
              NovaPlay<span className={styles.logoHighlight}>Systems</span>
            </span>
          </Link>

          <div className={styles.desktopNav}>
            <Link to="/servicios" className={styles.navLink}>Servicios</Link>
            <Link to="/backoffice" className={styles.navLink}>Backoffice</Link>
            <Link to="/como-funciona" className={styles.navLink}>Cómo funciona</Link>
            <Link to="/planes" className={styles.navLink}>Planes</Link>
            <button
              onClick={() => openModal('LEAD', { plan: 'custom' })}
              className={styles.ctaButton}
            >
              Solicitar Propuesta
            </button>
          </div>

          <button className={styles.mobileMenuToggle}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
