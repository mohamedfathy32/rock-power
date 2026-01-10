import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import i18n from '../i18n';

function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { path: '/', key: 'home' },
    { path: '/about', key: 'about' },
    { path: '/services', key: 'services' },
    { path: '/partners', key: 'ourWork' },
    { path: '/contact', key: 'contact' },
    // { path: '/contact', key: 'consultUs' },
  ];

  return (
    <nav className="bg-black border-b border-[#b9ff31] sticky top-0 z-50">
      <div className="container mx-auto px-10">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src="/logo.png" 
              alt="RockPower Logo" 
              className="h-14 md:h-20 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {navLinks.map((link, index) => (
              <motion.div
                key={`${link.path}-${link.key}-${index}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={link.path}
                  className={`${
                    location.pathname === link.path && link.key === 'home'
                      ? 'bg-[#b9ff31] text-black px-3 py-1.5 rounded'
                      : (location.pathname === link.path || (link.path === '/services' && location.pathname.startsWith('/services')))
                      ? 'text-[#b9ff31]'
                      : 'text-white hover:text-[#b9ff31]'
                  } transition-colors duration-200 font-medium text-sm lg:text-base`}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              </motion.div>
            ))}
            <motion.button
              onClick={toggleLanguage}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-1.5 bg-[#b9ff31] text-black rounded hover:bg-[#a3e026] transition-colors duration-200 font-medium text-sm"
            >
              {i18n.language === 'ar' ? 'EN' : 'AR'}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-[#b9ff31]"
          >
            <svg
              className="w-10 h-10"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 space-y-3 overflow-hidden"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block ${
                      (location.pathname === link.path || (link.path === '/services' && location.pathname.startsWith('/services')))
                        ? 'text-[#b9ff31]'
                        : 'text-white hover:text-[#b9ff31]'
                    } transition-colors duration-200 py-2`}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="w-full px-4 py-2 bg-[#b9ff31] text-black rounded hover:bg-[#a3e026] transition-colors duration-200 font-medium"
              >
                {i18n.language === 'ar' ? 'EN' : 'AR'}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar;

