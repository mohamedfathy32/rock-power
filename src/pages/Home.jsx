import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { FaBullseye, FaRocket } from 'react-icons/fa';
import i18n from '../i18n';

function Home() {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden w-full">
        {/* Background Gradient Effect */}
        <div className="absolute inset-0 bg-linear-to-br from-black via-black to-gray-900 opacity-50"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b9ff31]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#b9ff31]/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 py-20 relative z-10 w-full max-w-7xl">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Badge */}


              {/* Main Heading */}
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
                variants={itemVariants}
              >
                <motion.span
                  className="text-[#b9ff31]  mb-3"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {t('home.hero.boldIdeas')} ...
                </motion.span>
                <motion.span
                  className="text-white "
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {" "} {t('home.hero.massiveImpact')}
                </motion.span>
              </motion.h1>

              {/* Description */}
              <motion.p
                className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl"
                variants={itemVariants}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                {t('home.hero.mission')}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
              >
                <motion.a
                  href="  services"
                  className="px-8 py-4 bg-[#b9ff31] text-black rounded-lg text-base md:text-lg font-semibold inline-block"
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(185, 255, 49, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  {i18n.language === 'ar' ? 'اكتشف خدماتنا' : 'Explore Services'}
                </motion.a>
                <motion.a
                  href="contact"
                  className="px-8 py-4 border-2 border-[#b9ff31] text-[#b9ff31] rounded-lg text-base md:text-lg font-semibold inline-block"
                  whileHover={{ scale: 1.05, backgroundColor: '#b9ff31', color: '#000' }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  {i18n.language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Image Section */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-xl">
                {/* Decorative Elements */}
                <motion.div
                  className="absolute -top-10 -right-10 w-72 h-72 bg-[#b9ff31]/20 rounded-full blur-3xl -z-10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#b9ff31]/15 rounded-full blur-3xl -z-10"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                />

                {/* Main Image */}
                <motion.div
                  className="relative rounded-2xl overflow-hidden border-2 border-[#b9ff31]/30 shadow-2xl"
                  whileHover={{ scale: 1.02, borderColor: '#b9ff31' }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                    alt="Team collaboration"
                    className="w-full h-auto object-cover"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </motion.div>

                {/* Floating Elements */}
                {/* <motion.div
                  className="absolute top-20 -left-4 md:-left-6 bg-[#b9ff31]/10 backdrop-blur-sm border border-[#b9ff31]/30 rounded-lg p-3 md:p-4 max-w-[140px]"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="text-[#b9ff31] text-2xl font-bold">+120</div>
                  <div className="text-white text-xs">{i18n.language === 'ar' ? 'عميل سعيد' : 'Happy Clients'}</div>
                </motion.div> */}

                {/* <motion.div
                  className="absolute bottom-20 -right-4 md:-right-6 bg-[#b9ff31]/10 backdrop-blur-sm border border-[#b9ff31]/30 rounded-lg p-3 md:p-4 max-w-[140px]"
                  animate={{
                    y: [0, 10, 0],
                    rotate: [0, -5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <div className="text-[#b9ff31] text-2xl font-bold">+06</div>
                  <div className="text-white text-xs">{i18n.language === 'ar' ? 'سنوات خبرة' : 'Years Experience'}</div>
                </motion.div> */}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Rock Power Section */}
      <section id="about" className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              className="order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
                alt="Digital solutions"
                className="w-full h-auto rounded-lg object-cover"
              />
            </motion.div>
            <motion.div
              className="space-y-5 order-1 lg:order-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-[#b9ff31] mb-10">
                {t('home.whyRockPower.title')}
              </h2>
              {[
                t('home.whyRockPower.benefits.specialized'),
                t('home.whyRockPower.benefits.creative'),
                t('home.whyRockPower.benefits.afterSales'),
                t('home.whyRockPower.benefits.support')
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                >
                  <svg className="w-5 h-5 text-[#b9ff31] shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-white text-base md:text-lg font-bold">{benefit}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Who We Are Section */}
      <section className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#b9ff31] mb-8">
                {t('home.whoWeAre.title')}
              </h2>
              <p className="text-white text-base md:text-lg leading-relaxed mb-10 font-bold">
                {t('home.whoWeAre.description')}
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: '+06', label: t('home.whoWeAre.stats.experience') },
                  { value: '+120', label: t('home.whoWeAre.stats.clients') },
                  { value: '+05', label: t('home.whoWeAre.stats.countries') }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-4xl md:text-5xl font-bold text-[#b9ff31] mb-2">
                      {stat.value}
                    </div>
                    <p className="text-white text-sm md:text-base font-medium md:font-bold">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:justify-end"
            >
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                alt="Professional team"
                className="w-full max-w-md h-auto rounded-lg object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Vision & Mission Section */}
      <section className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 hover:border-[#b9ff31]/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaBullseye className="text-4xl text-[#b9ff31]" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#b9ff31]">
                {t('about.vision.title')}
              </h2>
            </div>
            <p className="text-white text-base md:text-lg leading-relaxed">
              {t('about.vision.description')}
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 hover:border-[#b9ff31]/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaRocket className="text-4xl text-[#b9ff31]" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#b9ff31]">
                {t('about.mission.title')}
              </h2>
            </div>
            <p className="text-white text-base md:text-lg leading-relaxed">
              {t('about.mission.description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left Image */}
            <motion.div
              className="hidden lg:flex justify-center order-1 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop"
                alt="Services"
                className="w-full h-auto rounded-lg object-cover max-w-sm"
              />
            </motion.div>

            {/* Services List - Center */}
            <div className="space-y-3 order-2 lg:order-2">
              <h2 className="text-3xl md:text-5xl font-bold text-[#b9ff31] mb-10 text-center">
                {t('home.ourServices.title')}
              </h2>
              <ul className="space-y-3 text-white text-center">
                {[
                  t('home.ourServices.services.marketing'),
                  t('home.ourServices.services.ecommerce'),
                  t('home.ourServices.services.app'),
                  t('home.ourServices.services.strategy'),
                  t('home.ourServices.services.web'),
                  t('home.ourServices.services.design')
                ].map((service, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3 justify-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <span className="text-[#b9ff31] mt-1">•</span>
                    <span className="text-2xl font-bold">{service}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right Image */}
            <motion.div
              className="hidden lg:flex justify-center order-3 lg:order-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop"
                alt="Services"
                className="w-full h-auto rounded-lg object-cover max-w-sm"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Client Logos Section */}
      <section className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <motion.div
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 items-center justify-items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {[
            "https://res.cloudinary.com/doryabvem/image/upload/v1768002709/profile-pdf-01-10-2026_01_33_AM_aaktbq.png",
            "https://res.cloudinary.com/doryabvem/image/upload/v1768002705/profile-pdf-01-10-2026_01_33_AM_1_j0ynvt.png",
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002705/profile-pdf-01-10-2026_01_34_AM_1_ilnd0x.png',
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002705/profile-pdf-01-10-2026_01_34_AM_eha7og.png',
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002704/profile-pdf-01-10-2026_01_35_AM_ofsj8a.png',
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002704/profile-pdf-01-10-2026_01_35_AM_1_ogxn5x.png',
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002703/profile-pdf-01-10-2026_01_36_AM_vc9cps.png',
            'https://res.cloudinary.com/doryabvem/image/upload/v1768002703/profile-pdf-01-10-2026_01_36_AM_1_bkglfp.png'
          ].map((logoUrl, index) => (
            <motion.div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 w-full h-24 flex items-center justify-center backdrop-blur-sm overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, borderColor: '#b9ff31' }}
            >
              <img
                src={logoUrl}
                alt={`Client Logo ${index + 1}`}
                className="max-w-full max-h-full object-contain w-full h-full"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Call to Action Section */}
      <section id="contact" className="container mx-auto px-4 py-12 md:py-20 border-t border-[#b9ff31]/30 w-full max-w-7xl overflow-x-hidden">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white text-lg md:text-xl mb-8 leading-relaxed">
            {t('home.cta.question')}
          </p>
          <motion.a
            href={`tel:${t('home.cta.phone')}`}
            className="inline-block bg-[#b9ff31] text-black px-8 py-3 rounded-lg text-base md:text-lg font-semibold"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(185, 255, 49, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            {t('home.cta.phone')}
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
