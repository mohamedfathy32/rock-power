import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import i18n from '../i18n';
import services from '../utils/services';

function Services() {
  const { t } = useTranslation();
  const currentLang = i18n.language;

  // Sort services by order
  const sortedServices = [...services].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-black via-black to-gray-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b9ff31]/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10 w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#b9ff31] mb-6">
              {t('services.title')}
            </h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              {currentLang === 'ar' 
                ? 'نقدم حلولاً رقمية مبتكرة ومتكاملة لتحويل أفكارك إلى واقع ملموس'
                : 'We offer innovative and integrated digital solutions to turn your ideas into reality'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16 md:py-24 w-full max-w-7xl">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          {sortedServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-[#b9ff31] transition-all duration-300 h-full flex flex-col group"
                >
                  <div className="mb-4">
                    <IconComponent className="text-5xl text-[#b9ff31]" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl font-bold text-[#b9ff31]">{service.order}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#b9ff31] transition-colors">
                    {service.title[currentLang]}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed grow mb-4">
                    {service.description[currentLang]}
                  </p>
                  <div className="text-[#b9ff31] text-sm font-medium flex items-center gap-2 mt-auto">
                    <span>{currentLang === 'ar' ? 'اعرف المزيد' : 'Learn More'}</span>
                    <span>→</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}

export default Services;
