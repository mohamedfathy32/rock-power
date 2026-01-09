import { FaGlobe, FaPalette, FaSearch, FaChartLine, FaFacebook, FaCamera, FaLightbulb, FaMobileAlt } from 'react-icons/fa';

export const services = [
  {
    slug: 'web-ecommerce',
    order: 1,
    icon: FaGlobe,
    title: {
      ar: 'حلول الويب و التجارة الالكترونية',
      en: 'Web Solutions and E-Commerce'
    },
    description: {
      ar: 'نقدم حلولاً شاملة لتطوير المواقع الإلكترونية والتجارة الإلكترونية لتساعدك على بناء حضورك الرقمي وزيادة مبيعاتك',
      en: 'We provide comprehensive web development and e-commerce solutions to help you build your digital presence and increase your sales'
    }
  },
  {
    slug: 'graphic-design',
    order: 2,
    icon: FaPalette,
    title: {
      ar: 'التصميم الجرافيكي',
      en: 'Graphic Design'
    },
    description: {
      ar: 'نقدم خدمات التصميم الجرافيكي الاحترافية لإنشاء هوية بصرية قوية ومميزة لعلامتك التجارية',
      en: 'We offer professional graphic design services to create a strong and distinctive visual identity for your brand'
    }
  },
  {
    slug: 'seo',
    order: 3,
    icon: FaSearch,
    title: {
      ar: 'تحسين محركات البحث',
      en: 'Search Engine Optimization (SEO)'
    },
    description: {
      ar: 'نحسن ظهور موقعك في محركات البحث لزيادة الزيارات والتحويلات وتحقيق نتائج قابلة للقياس',
      en: 'We optimize your website\'s visibility in search engines to increase traffic, conversions, and achieve measurable results'
    }
  },
  {
    slug: 'digital-marketing',
    order: 4,
    icon: FaChartLine,
    title: {
      ar: 'التسويق الالكتروني',
      en: 'Digital Marketing'
    },
    description: {
      ar: 'استراتيجيات تسويق رقمي متكاملة لزيادة وعي علامتك التجارية وتحقيق أهدافك التسويقية',
      en: 'Integrated digital marketing strategies to increase your brand awareness and achieve your marketing goals'
    }
  },
  {
    slug: 'social-media',
    order: 5,
    icon: FaFacebook,
    title: {
      ar: 'إدارة وسائل التواصل الاجتماعي',
      en: 'Social Media Management'
    },
    description: {
      ar: 'إدارة احترافية لوسائل التواصل الاجتماعي لتعزيز وجودك الرقمي وبناء مجتمع حول علامتك التجارية',
      en: 'Professional social media management to enhance your digital presence and build a community around your brand'
    }
  },
  {
    slug: 'photography-video',
    order: 6,
    icon: FaCamera,
    title: {
      ar: 'التصوير و الانتاج للصور والفيديو',
      en: 'Photography & Video Production'
    },
    description: {
      ar: 'خدمات تصوير وإنتاج احترافية للصور والفيديو لإبراز قصتك بشكل جذاب ومؤثر',
      en: 'Professional photography and video production services to showcase your story in an attractive and impactful way'
    }
  },
  {
    slug: 'consulting',
    order: 7,
    icon: FaLightbulb,
    title: {
      ar: 'الاستشارات الرقمية و الاستراتيجية',
      en: 'Digital & Strategic Consulting'
    },
    description: {
      ar: 'استشارات استراتيجية متخصصة لمساعدتك على اتخاذ قرارات مدروسة وتحقيق أهدافك الرقمية',
      en: 'Specialized strategic consulting to help you make informed decisions and achieve your digital goals'
    }
  },
  {
    slug: 'mobile-app',
    order: 8,
    icon: FaMobileAlt,
    title: {
      ar: 'تطوير التطبيقات و الموبايل',
      en: 'Mobile & App Development'
    },
    description: {
      ar: 'تطوير تطبيقات موبايل احترافية لأنظمة iOS و Android لتعزيز تفاعل عملائك مع علامتك التجارية',
      en: 'Professional mobile app development for iOS and Android platforms to enhance your customers\' interaction with your brand'
    }
  }
];

export default services;

