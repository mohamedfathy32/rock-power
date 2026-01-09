import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import i18n from '../i18n';

function Contact() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b9ff31]/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10 w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#b9ff31] mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              {i18n.language === 'ar'
                ? 'نحن هنا للإجابة على أسئلتك وتقديم الحلول التي تحتاجها. تواصل معنا اليوم!'
                : 'We are here to answer your questions and provide the solutions you need. Contact us today!'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-2xl font-bold text-[#b9ff31] mb-6">
                {i18n.language === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
              </h2>
              <div className="space-y-4">
                <motion.a
                  href={`tel:${t('home.cta.phone')}`}
                  className="flex items-center gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-lg hover:border-[#b9ff31] transition-colors duration-300 group"
                  whileHover={{ scale: 1.02, borderColor: '#b9ff31' }}
                >
                  <FaPhone className="text-2xl text-[#b9ff31]" />
                  <div>
                    <div className="text-gray-400 text-sm">{i18n.language === 'ar' ? 'الهاتف' : 'Phone'}</div>
                    <div className="text-white font-semibold">{t('home.cta.phone')}</div>
                  </div>
                </motion.a>
                
                <motion.a
                  href="mailto:info@rockpower.online"
                  className="flex items-center gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-lg hover:border-[#b9ff31] transition-colors duration-300 group"
                  whileHover={{ scale: 1.02, borderColor: '#b9ff31' }}
                >
                  <FaEnvelope className="text-2xl text-[#b9ff31]" />
                  <div>
                    <div className="text-gray-400 text-sm">{i18n.language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</div>
                    <div className="text-white font-semibold">info@rockpower.online</div>
                  </div>
                </motion.a>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <FaClock className="text-[#b9ff31]" />
                <h3 className="text-xl font-bold text-white">
                  {i18n.language === 'ar' ? 'ساعات العمل' : 'Working Hours'}
                </h3>
              </div>
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                <p className="text-gray-300">
                  {i18n.language === 'ar' 
                    ? 'الأحد - الخميس: 9:00 ص - 6:00 م'
                    : 'Sunday - Thursday: 9:00 AM - 6:00 PM'}
                </p>
                <p className="text-gray-300 mt-2">
                  {i18n.language === 'ar' 
                    ? 'الجمعة - السبت: مغلق'
                    : 'Friday - Saturday: Closed'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-[#b9ff31] mb-6">
              {i18n.language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a Message'}
            </h2>
            <form className="space-y-6">
              <div>
                <label className="block text-white mb-2">
                  {i18n.language === 'ar' ? 'الاسم' : 'Name'}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#b9ff31] transition-colors"
                  placeholder={i18n.language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                />
              </div>
              <div>
                <label className="block text-white mb-2">
                  {i18n.language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#b9ff31] transition-colors"
                  placeholder={i18n.language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                />
              </div>
              <div>
                <label className="block text-white mb-2">
                  {i18n.language === 'ar' ? 'الرسالة' : 'Message'}
                </label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#b9ff31] transition-colors resize-none"
                  placeholder={i18n.language === 'ar' ? 'أدخل رسالتك' : 'Enter your message'}
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-[#b9ff31] text-black rounded-lg font-semibold text-lg"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(185, 255, 49, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                {i18n.language === 'ar' ? 'إرسال' : 'Send'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
