import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'te' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Telugu translations
const translations = {
  te: {
    // Navigation
    'nav.home': 'హోమ్',
    'nav.breaking': 'బ్రేకింగ్',
    'nav.politics': 'రాజకీయాలు',
    'nav.sports': 'క్రీడలు',
    'nav.entertainment': 'వినోదం',
    'nav.business': 'వ్యాపారం',
    'nav.technology': 'సాంకేతికత',
    'nav.health': 'ఆరోగ్యం',
    'nav.education': 'విద్య',
    'nav.local': 'స్థానిక వార్తలు',
    'nav.submit': 'వార్త పంపండి',
    
    // Common
    'common.loading': 'లోడ్ అవుతోంది...',
    'common.error': 'ఎర్రర్',
    'common.success': 'విజయవంతం',
    'common.share': 'షేర్ చేయండి',
    'common.like': 'లైక్',
    'common.comment': 'కామెంట్',
    'common.comments': 'కామెంట్లు',
    'common.read_more': 'మరింత చదవండి',
    'common.views': 'వీక్షణలు',
    'common.shares': 'షేర్లు',
    
    // Home page
    'home.breaking_news': 'బ్రేకింగ్ న్యూస్',
    'home.latest_news': 'తాజా వార్తలు',
    'home.trending': 'ట్రెండింగ్',
    'home.categories': 'వర్గాలు',
    
    // News submission
    'submit.title': 'వార్త పంపండి',
    'submit.description': 'మీ దగ్గర ముఖ్యమైన వార్త ఉందా? మాతో పంచుకోండి',
    'submit.news_title': 'వార్త శీర్షిక',
    'submit.news_content': 'వార్త వివరాలు',
    'submit.your_name': 'మీ పేరు',
    'submit.your_email': 'మీ ఇమెయిల్',
    'submit.your_phone': 'మీ ఫోన్ నంబర్',
    'submit.add_media': 'ఫోటోలు/వీడియోలు జోడించండి',
    'submit.submit_news': 'వార్త పంపండి',
    
    // Categories
    'category.breaking': 'బ్రేకింగ్ న్యూస్',
    'category.politics': 'రాజకీయాలు',
    'category.sports': 'క్రీడలు',
    'category.entertainment': 'వినోదం',
    'category.business': 'వ్యాపారం',
    'category.technology': 'సాంకేతికత',
    'category.health': 'ఆరోగ్యం',
    'category.education': 'విద్య',
    'category.weather': 'వాతావరణం',
    'category.local': 'స్థానిక వార్తలు',
    'category.international': 'అంతర్జాతీయ వార్తలు',
    
    // Admin
    'admin.login': 'అడ్మిన్ లాగిన్',
    'admin.dashboard': 'డాష్‌బోర్డ్',
    'admin.news_management': 'వార్తల నిర్వహణ',
    'admin.user_management': 'యూజర్ నిర్వహణ',
    'admin.analytics': 'విశ్లేషణలు',
    
    // Footer
    'footer.about': 'మా గురించి',
    'footer.contact': 'సంప్రదింపులు',
    'footer.privacy': 'గోప్యతా విధానం',
    'footer.terms': 'నిబంధనలు',
    'footer.copyright': '© 2024 తెలుగు న్యూస్. అన్ని హక్కులు రక్షితం.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.breaking': 'Breaking',
    'nav.politics': 'Politics',
    'nav.sports': 'Sports',
    'nav.entertainment': 'Entertainment',
    'nav.business': 'Business',
    'nav.technology': 'Technology',
    'nav.health': 'Health',
    'nav.education': 'Education',
    'nav.local': 'Local News',
    'nav.submit': 'Submit News',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.share': 'Share',
    'common.like': 'Like',
    'common.comment': 'Comment',
    'common.comments': 'Comments',
    'common.read_more': 'Read More',
    'common.views': 'Views',
    'common.shares': 'Shares',
    
    // Home page
    'home.breaking_news': 'Breaking News',
    'home.latest_news': 'Latest News',
    'home.trending': 'Trending',
    'home.categories': 'Categories',
    
    // News submission
    'submit.title': 'Submit News',
    'submit.description': 'Have important news? Share it with us',
    'submit.news_title': 'News Title',
    'submit.news_content': 'News Content',
    'submit.your_name': 'Your Name',
    'submit.your_email': 'Your Email',
    'submit.your_phone': 'Your Phone',
    'submit.add_media': 'Add Photos/Videos',
    'submit.submit_news': 'Submit News',
    
    // Categories
    'category.breaking': 'Breaking News',
    'category.politics': 'Politics',
    'category.sports': 'Sports',
    'category.entertainment': 'Entertainment',
    'category.business': 'Business',
    'category.technology': 'Technology',
    'category.health': 'Health',
    'category.education': 'Education',
    'category.weather': 'Weather',
    'category.local': 'Local News',
    'category.international': 'International',
    
    // Admin
    'admin.login': 'Admin Login',
    'admin.dashboard': 'Dashboard',
    'admin.news_management': 'News Management',
    'admin.user_management': 'User Management',
    'admin.analytics': 'Analytics',
    
    // Footer
    'footer.about': 'About Us',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.copyright': '© 2024 Telugu News. All rights reserved.',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'te';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.te] || key;
  };

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};