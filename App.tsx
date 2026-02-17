import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import Home from './pages/Home';
import PlaceholderPage from './pages/PlaceholderPage';
import TechnicalDetails from './pages/TechnicalDetails';
import PaymentPage from './pages/PaymentPage';
import SportsbookPage from './pages/SportsbookPage';
import CasinoPage from './pages/CasinoPage';
import BackofficePage from './pages/BackofficePage';
import LicenciasPage from './pages/LicenciasPage';
import SoportePage from './pages/SoportePage';
import TurnkeyPage from './pages/TurnkeyPage';
import RetailPage from './pages/RetailPage';
import ModalContainer from './components/modals/ModalContainer';
import Preloader from './components/Preloader';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import ServicesPage from './pages/ServicesPage';
import PlansPage from './pages/PlansPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutUsPage from './pages/AboutUsPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import CookiesPage from './pages/CookiesPage';
import {
  Gamepad2,
  LayoutDashboard,
  Trophy,
  CreditCard,
  FileCheck,
  Settings,
  Users,
  Briefcase,
  FileText,
  Mail,
  Shield,
  Lock,
  Cookie,
  HelpCircle
} from 'lucide-react';

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(true); // Sidebar starts collapsed
  const [isLoading, setIsLoading] = React.useState(true);
  const location = useLocation();

  // Auto scroll to top and collapse sidebar on route change
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    // Always collapse sidebar when navigating to any page
    setIsSidebarCollapsed(true);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-orange-500 selection:text-white overflow-x-hidden relative">
      <ParticlesBackground />
      <Preloader onComplete={() => setIsLoading(false)} />

      {/* Sidebar renders always but controls its own visibility via isLoading prop */}
      <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} isLoading={isLoading} />

      {!isLoading && (
        <>
          <Navbar />

          {/* Main Content Area */}
          <main
            className={`transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'md:pr-[60px]' : 'md:pr-[280px]'}
        `}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Routes location={location}>
                  <Route path="/" element={<Home />} />

                  {/* Sidebar/Main Pages */}
                  <Route path="/servicios" element={<ServicesPage />} />
                  <Route path="/casino" element={<CasinoPage />} />
                  <Route path="/backoffice" element={<BackofficePage />} />
                  <Route path="/sportsbook" element={<SportsbookPage />} />
                  <Route path="/pagos" element={<PaymentPage />} />
                  <Route path="/licencias" element={<LicenciasPage />} />
                  <Route path="/soporte" element={<SoportePage />} />
                  <Route path="/turnkey" element={<TurnkeyPage />} />
                  <Route path="/retail" element={<RetailPage />} />
                  <Route path="/planes" element={<PlansPage />} />

                  {/* Company Pages */}
                  <Route path="/sobre-nosotros" element={<AboutUsPage />} />
                  <Route path="/carreras" element={<CareersPage />} />

                  <Route path="/contacto" element={<ContactPage />} />

                  {/* Legal Pages */}
                  <Route path="/terminos" element={<TermsPage />} />
                  <Route path="/privacidad" element={<PrivacyPage />} />
                  <Route path="/cookies" element={<CookiesPage />} />

                  {/* Functional Pages */}
                  <Route path="/como-funciona" element={<HowItWorksPage />} />

                  {/* Technical Pages */}
                  <Route path="/detalles-tecnicos" element={<TechnicalDetails />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
            <Footer />
          </main>

          <ScrollToTop />
          <ModalContainer />
        </>
      )}
    </div>
  );
}

export default App;
