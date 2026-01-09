import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaLaptop, FaShip, FaBox, FaStore, FaEye, FaHamburger } from 'react-icons/fa';
import i18n from '../i18n';

function Partners() {
  const { t } = useTranslation();

  const partners = [
    { name: 'CODE OF FORCE', icon: FaLaptop },
    { name: 'LADICS', icon: FaShip },
    { name: 'طلباتكم', icon: FaBox },
    { name: 'olga store', icon: FaStore },
    { name: 'attention', icon: FaEye },
    { name: 'Snack Way', icon: FaHamburger }
  ];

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
              {t('partners.title')}
            </h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              {i18n.language === 'ar'
                ? 'نفتخر بشراكاتنا الاستراتيجية مع الشركات الرائدة في مختلف القطاعات'
                : 'We are proud of our strategic partnerships with leading companies across various sectors'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="container mx-auto px-4 py-16 md:py-24 w-full max-w-7xl">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {partners.map((partner, index) => {
            const IconComponent = partner.icon;
            return (
              <motion.div
                key={index}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 hover:border-[#b9ff31]/50 transition-all duration-300 flex flex-col items-center justify-center min-h-[200px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, borderColor: '#b9ff31', boxShadow: '0 0 30px rgba(185, 255, 49, 0.2)' }}
              >
                <IconComponent className="text-6xl text-[#b9ff31] mb-4" />
                <h3 className="text-xl font-bold text-white text-center">{partner.name}</h3>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Partnership Message */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-[#b9ff31]/10 to-transparent border-l-4 border-[#b9ff31] p-8 rounded-lg max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-white text-lg md:text-xl leading-relaxed text-center">
            {i18n.language === 'ar'
              ? 'نعمل مع شركائنا لتقديم أفضل الحلول والخدمات لعملائنا. إذا كنت مهتماً بالشراكة معنا، تواصل معنا اليوم.'
              : 'We work with our partners to deliver the best solutions and services to our clients. If you are interested in partnering with us, contact us today.'}
          </p>
        </motion.div>
      </section>
    </div>
  );
}

export default Partners;
