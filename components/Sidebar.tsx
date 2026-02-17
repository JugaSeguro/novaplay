
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home,
    Gamepad2,
    Trophy,
    LayoutDashboard,
    CreditCard,
    FileCheck,
    Settings,
    Menu,
    X,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';

const sidebarItems = [
    { path: '/', icon: <Home size={22} />, label: 'Inicio' },
    { path: '/casino', icon: <Gamepad2 size={22} />, label: 'Casino' },
    { path: '/backoffice', icon: <LayoutDashboard size={22} />, label: 'Backoffice' },
    { path: '/sportsbook', icon: <Trophy size={22} />, label: 'Sportsbook' },
    { path: '/pagos', icon: <CreditCard size={22} />, label: 'Pagos' },
    { path: '/licencias', icon: <FileCheck size={22} />, label: 'Licencias' },
    { path: '/planes', icon: <Settings size={22} />, label: 'Planes' },
];

interface SidebarProps {
    isCollapsed: boolean;
    setIsCollapsed: (value: boolean) => void;
    isLoading?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed, isLoading = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isReady, setIsReady] = useState(false);
    const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
    const location = useLocation();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const toggleMobile = () => setIsOpen(!isOpen);
    const toggleDesktop = () => setIsCollapsed(!isCollapsed);

    const showText = isOpen || (!isMobile && !isCollapsed);

    return (
        <>
            {/* Mobile Toggle Button */}
            <motion.div
                className={styles.mobileToggle}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                onClick={toggleMobile}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>

            {/* Mobile Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleMobile}
                        className={styles.backdrop}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Content */}
            <motion.aside
                initial={false}
                animate={{
                    width: isOpen ? '280px' : (isMobile ? '0px' : (isCollapsed ? '60px' : '280px')),
                    x: (isMobile && !isOpen) ? '100%' : 0,
                    opacity: (isMobile && !isOpen) ? 0 : 1
                }}
                transition={{
                    width: { type: 'spring', damping: 25, stiffness: 200 },
                    x: { type: 'spring', damping: 25, stiffness: 200 },
                    opacity: { duration: 0.2 }
                }}
                className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}
            >
                <div className={styles.sidebarContent}>
                    {/* Navigation Links */}
                    <nav className={styles.nav}>
                        {sidebarItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={`${styles.navLink} ${showText ? styles.navLinkExpanded : styles.navLinkCollapsed
                                    } ${location.pathname === item.path ? styles.navLinkActive : ''}`}
                            >
                                <div className={styles.iconWrapper}>
                                    {item.icon}
                                </div>
                                {showText && (
                                    <span className={styles.linkLabel}>{item.label}</span>
                                )}

                                {/* Tooltip for collapsed mode */}
                                {isCollapsed && !isOpen && (
                                    <div className={`${styles.tooltip} ${styles.desktopOnly}`}>
                                        {item.label}
                                    </div>
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Collapse Toggle */}
                    <div className={`${styles.collapseToggleWrapper} ${styles.desktopOnly}`}>
                        <button onClick={toggleDesktop} className={styles.collapseButton}>
                            {isCollapsed ? (
                                <ChevronLeft size={20} />
                            ) : (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <ChevronRight size={20} />
                                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Colapsar</span>
                                </div>
                            )}
                        </button>
                    </div>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
