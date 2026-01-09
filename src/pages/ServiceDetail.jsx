import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { HiArrowLeft } from 'react-icons/hi';
import i18n from '../i18n';
import services from '../utils/services';

function ServiceDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const currentLang = i18n.language;

  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center overflow-x-hidden">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#b9ff31] mb-4">
            {currentLang === 'ar' ? 'الخدمة غير موجودة' : 'Service Not Found'}
          </h1>
          <Link to="/services" className="text-[#b9ff31] hover:underline">
            {currentLang === 'ar' ? 'العودة إلى الخدمات' : 'Back to Services'}
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = service.icon;

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b9ff31]/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10 w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#b9ff31] hover:underline mb-6 text-sm md:text-base"
            >
              <HiArrowLeft className="text-xl" />
              <span>{currentLang === 'ar' ? 'العودة إلى الخدمات' : 'Back to Services'}</span>
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <IconComponent className="text-6xl text-[#b9ff31]" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#b9ff31]">
                {service.title[currentLang]}
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              {service.description[currentLang]}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="container mx-auto px-4 py-16 md:py-24 w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Features Section */}
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#b9ff31] mb-6">
              {currentLang === 'ar' ? 'ما نقدمه' : 'What We Offer'}
            </h2>
            <ul className="space-y-4 text-white">
              {[
                currentLang === 'ar' ? 'حلول مخصصة وفقاً لاحتياجاتك' : 'Customized solutions tailored to your needs',
                currentLang === 'ar' ? 'فريق من الخبراء المحترفين' : 'Team of professional experts',
                currentLang === 'ar' ? 'دعم مستمر ومتابعة دورية' : 'Continuous support and regular follow-up',
                currentLang === 'ar' ? 'نتائج قابلة للقياس ومضمونة' : 'Measurable and guaranteed results'
              ].map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <FaCheckCircle className="w-5 h-5 text-[#b9ff31] flex-shrink-0 mt-1" />
                  <span className="text-base md:text-lg">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-r from-[#b9ff31]/10 to-transparent border-l-4 border-[#b9ff31] p-8 rounded-lg text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              {currentLang === 'ar' ? 'جاهز للبدء؟' : 'Ready to Get Started?'}
            </h3>
            <p className="text-white text-lg mb-6">
              {currentLang === 'ar' 
                ? 'تواصل معنا اليوم لمعرفة كيف يمكننا مساعدتك في تحقيق أهدافك الرقمية'
                : 'Contact us today to learn how we can help you achieve your digital goals'}
            </p>
            <Link
              to="/contact"
              className="inline-block bg-[#b9ff31] text-black px-8 py-4 rounded-lg text-base md:text-lg font-semibold hover:bg-[#a3e026] transition-colors duration-200"
            >
              {currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export default ServiceDetail;
