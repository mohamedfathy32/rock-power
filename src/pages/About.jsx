import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { FaStar  , FaLaptop, FaChartBar } from 'react-icons/fa';
import i18n from '../i18n';

function About() {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-linear-to-br from-black via-black to-gray-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b9ff31]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b9ff31]/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#b9ff31] mb-6">
              {t('about.title')}
            </h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed">
              {t('about.description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto space-y-12"
        >
          {/* Approach Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-1 h-12 bg-[#b9ff31]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                {i18n.language === 'ar' ? 'نهجنا' : 'Our Approach'}
              </h2>
            </div>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              {t('about.approach')}
            </p>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8"
          >
            {[
              {
                icon: FaStar  ,
                title: i18n.language === 'ar' ? 'الإبداع' : 'Creativity',
                description: i18n.language === 'ar' 
                  ? 'نحن نؤمن بقوة الإبداع في تحويل الأفكار إلى واقع ملموس'
                  : 'We believe in the power of creativity to transform ideas into reality'
              },
              {
                icon: FaLaptop,
                title: i18n.language === 'ar' ? 'التكنولوجيا' : 'Technology',
                description: i18n.language === 'ar'
                  ? 'نستخدم أحدث التقنيات لتقديم حلول متطورة وحديثة'
                  : 'We use the latest technologies to deliver cutting-edge solutions'
              },
              {
                icon: FaChartBar,
                title: i18n.language === 'ar' ? 'البيانات' : 'Data',
                description: i18n.language === 'ar'
                  ? 'نعتمد على البيانات لاتخاذ قرارات استراتيجية مدروسة'
                  : 'We rely on data to make informed strategic decisions'
              }
            ].map((value, index) => {
              const IconComponent = value.icon;
              return (
              <motion.div
                key={index}
                className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-[#b9ff31]/50 transition-colors duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, borderColor: '#b9ff31' }}
              >
                <IconComponent className="text-4xl text-[#b9ff31] mb-4" />
                <h3 className="text-xl font-bold text-[#b9ff31] mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            );
            })}
          </motion.div>

          {/* Vision Section */}
          <motion.div variants={itemVariants} className="space-y-6 pt-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-1 h-12 bg-[#b9ff31]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#b9ff31]">
                {t('about.vision.title')}
              </h2>
            </div>
            <div className="bg-gradient-to-r from-[#b9ff31]/10 to-transparent border-l-4 border-[#b9ff31] p-8 rounded-lg">
              <p className="text-white text-lg md:text-xl leading-relaxed">
                {t('about.vision.description')}
              </p>
            </div>
          </motion.div>

          {/* Mission Section */}
          <motion.div variants={itemVariants} className="space-y-6 pt-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-1 h-12 bg-[#b9ff31]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#b9ff31]">
                {t('about.mission.title')}
              </h2>
            </div>
            <div className="bg-gradient-to-r from-[#b9ff31]/10 to-transparent border-l-4 border-[#b9ff31] p-8 rounded-lg">
              <p className="text-white text-lg md:text-xl leading-relaxed">
                {t('about.mission.description')}
              </p>
            </div>
          </motion.div>

          {/* Commitment Section */}
          <motion.div variants={itemVariants} className="space-y-6 pt-12">
            <div className="bg-gradient-to-r from-[#b9ff31]/10 to-transparent border-l-4 border-[#b9ff31] p-8 rounded-lg">
              <p className="text-white text-lg md:text-xl leading-relaxed">
                {t('about.commitment')}
              </p>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12"
          >
            {[
              { value: '+06', label: t('home.whoWeAre.stats.experience') },
              { value: '+120', label: t('home.whoWeAre.stats.clients') },
              { value: '+05', label: t('home.whoWeAre.stats.countries') }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-5xl md:text-6xl font-bold text-[#b9ff31] mb-3">
                  {stat.value}
                </div>
                <p className="text-white text-base md:text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export default About;
