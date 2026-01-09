import { Suspense, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router, LoadingFallback } from './utils/routes';
import i18n from './i18n';
import './App.css';

function App() {
  // Set document direction and language based on current language
  useEffect(() => {
    const handleLanguageChange = () => {
      const currentLanguage = i18n.language;
      const isRTL = currentLanguage === 'ar';

      // Set document direction
      document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

      // Set document language attribute
      document.documentElement.lang = currentLanguage;

      // Add/remove RTL class to body for additional styling
      if (isRTL) {
        document.body.classList.add('rtl');
      } else {
        document.body.classList.remove('rtl');
      }
    };

    // Initial setup
    handleLanguageChange();

    // Listen for language changes
    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, []);

  return (
    <Suspense fallback={<LoadingFallback />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
