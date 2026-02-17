
import React from 'react';
import { Link } from 'react-router-dom';
import { Send, Globe, ShieldCheck } from 'lucide-react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.mainGrid}>
          <div className={styles.brandColumn}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>N</div>
              <span className={styles.logoText}>
                NovaPlay<span className={styles.logoHighlight}>Systems</span>
              </span>
            </Link>
            <p className={styles.brandDescription}>
              Potenciando la próxima generación de operadores iGaming con tecnología de vanguardia y soluciones integrales.
            </p>
            <div className={styles.socialLinks}>
              <a
                href="https://t.me/brancafest"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>
            </div>
          </div>

          <div className={styles.linksGrid}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Empresa</h4>
              <ul className={styles.linkList}>
                <li className={styles.linkItem}><Link to="/sobre-nosotros">Sobre Nosotros</Link></li>
                <li className={styles.linkItem}><Link to="/carreras">Carreras</Link></li>

                <li className={styles.linkItem}><Link to="/contacto">Contacto</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Producto</h4>
              <ul className={styles.linkList}>
                <li className={styles.linkItem}><Link to="/casino">Casino Online</Link></li>
                <li className={styles.linkItem}><Link to="/sportsbook">Sportsbook</Link></li>
                <li className={styles.linkItem}><Link to="/backoffice">Backoffice</Link></li>
                <li className={styles.linkItem}><Link to="/pagos">Métodos de Pago</Link></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Legal</h4>
              <ul className={styles.linkList}>
                <li className={styles.linkItem}><Link to="/licencias">Licencia iGaming</Link></li>
                <li className={styles.linkItem}><Link to="/terminos">Términos de Servicio</Link></li>
                <li className={styles.linkItem}><Link to="/privacidad">Política de Privacidad</Link></li>
                <li className={styles.linkItem}><Link to="/cookies">Preferencias de Cookies</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© 2026 NovaPlay Systems. Todos los derechos reservados.</p>
          <div className={styles.badges}>
            <span className={styles.badge}>
              <div className={styles.statusDot}></div>
              Sistemas Online
            </span>
            <span className={styles.badge}>
              <ShieldCheck size={14} className={styles.shieldIcon} />
              Certificado SSL
            </span>
            <span className={styles.badge}>
              <Globe size={14} className={styles.globeIcon} />
              Global Latam
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
