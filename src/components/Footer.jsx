import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import i18n from '../i18n';

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { path: '/', key: 'home' },
    { path: '/about', key: 'about' },
    { path: '/services', key: 'services' },
    { path: '/partners', key: 'partners' },
    { path: '/contact', key: 'contact' },
  ];

  return (
    <footer className="bg-black border-t border-[#b9ff31] text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img 
                src="/logo.png" 
                alt="RockPower Logo" 
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-white text-sm font-medium">
              {t('home.footer.tagline')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              {i18n.language === 'ar' ? 'خدماتنا' : 'Services'}
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'التسويق (SEM & SEO)' : 'Marketing (SEM & SEO)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'حلول التجارة الإلكترونية' : 'E-Commerce Solutions'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'تطوير التطبيقات' : 'App Development'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'استراتيجية التسويق الرقمي' : 'Digital Marketing Strategy'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'تطوير المواقع' : 'Web Development'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#b9ff31]">•</span>
                <span>{i18n.language === 'ar' ? 'تصميم UX/UI' : 'UX/UI Design'}</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              {i18n.language === 'ar' ? 'روابط' : 'Links'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <motion.div whileHover={{ x: 5 }}>
                  <Link to="/" className="text-gray-400 hover:text-[#b9ff31] transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#b9ff31]">→</span>
                    <span>{i18n.language === 'ar' ? 'الرئيسية' : 'Home'}</span>
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 5 }}>
                  <Link to="/contact" className="text-gray-400 hover:text-[#b9ff31] transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#b9ff31]">→</span>
                    <span>{i18n.language === 'ar' ? 'تواصل معنا' : 'Contact Us'}</span>
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover={{ x: 5 }}>
                  <Link to="/about" className="text-gray-400 hover:text-[#b9ff31] transition-colors duration-200 flex items-center gap-2">
                    <span className="text-[#b9ff31]">→</span>
                    <span>{i18n.language === 'ar' ? 'من نحن' : 'About Us'}</span>
                  </Link>
                </motion.div>
              </li>
              <li className="text-gray-400 flex items-center gap-2">
                <span>→</span>
                <span>{i18n.language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</span>
              </li>
              <li className="text-gray-400 flex items-center gap-2">
                <span>→</span>
                <span>{i18n.language === 'ar' ? 'شروط الاستخدام' : 'Terms of Use'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>
            &copy; {currentYear} RockPower. {i18n.language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

