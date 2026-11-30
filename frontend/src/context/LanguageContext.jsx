import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const LanguageContext = createContext(null);

export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
];

const translations = {
  en: {
    appName: 'Sakhi Care AI',
    tagline: 'Your Companion for a Healthier Pregnancy',
    startUsing: 'Start Using Sakhi',
    watchDemo: 'Watch Demo',
    getStarted: 'Get Started',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    aiAssistant: 'AI Assistant',
    symptomChecker: 'Symptom Checker',
    misinformationCheck: 'Misinformation Check',
    healthResources: 'Health Resources',
    myPregnancy: 'My Pregnancy',
    chatHistory: 'Chat History',
    profile: 'Profile',
    logout: 'Logout',
    welcome: 'Welcome',
    weekPregnancy: 'Week of Pregnancy',
    askSakhi: 'Ask Sakhi',
    typeMessage: 'Type your question...',
    send: 'Send',
    analyzing: 'Analyzing...',
    checkSymptoms: 'Check My Symptoms',
    verify: 'Verify Claim',
    enterClaim: 'Enter a pregnancy-related claim to verify...',
    emergencyNotice: '🚨 Emergency: Call 108 immediately',
    disclaimer: 'This is for educational purposes only. Always consult your healthcare provider.',
    dailyTip: 'Daily Tip',
    quickActions: 'Quick Actions',
    recentChats: 'Recent Conversations',
    name: 'Full Name',
    email: 'Email Address',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    phone: 'Phone Number',
    dueDate: 'Due Date',
    language: 'Preferred Language',
    save: 'Save Changes',
    loading: 'Loading...',
    error: 'Something went wrong. Please try again.',
    success: 'Success!',
  },
  kn: {
    appName: 'ಸಾಖಿ ಕೇರ್ AI',
    tagline: 'ಆರೋಗ್ಯಕರ ಗರ್ಭಾವಸ್ಥೆಗೆ ನಿಮ್ಮ ಸಂಗಾತಿ',
    startUsing: 'ಸಾಖಿ ಬಳಸಿ',
    watchDemo: 'ಡೆಮೊ ನೋಡಿ',
    getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    aiAssistant: 'AI ಸಹಾಯಕ',
    symptomChecker: 'ರೋಗಲಕ್ಷಣ ಪರಿಶೀಲಕ',
    misinformationCheck: 'ತಪ್ಪು ಮಾಹಿತಿ ಪರಿಶೀಲನೆ',
    healthResources: 'ಆರೋಗ್ಯ ಸಂಪನ್ಮೂಲಗಳು',
    myPregnancy: 'ನನ್ನ ಗರ್ಭಾವಸ್ಥೆ',
    chatHistory: 'ಚಾಟ್ ಇತಿಹಾಸ',
    profile: 'ಪ್ರೊಫೈಲ್',
    logout: 'ಲಾಗ್ ಔಟ್',
    welcome: 'ಸ್ವಾಗತ',
    weekPregnancy: 'ಗರ್ಭಾವಸ್ಥೆಯ ವಾರ',
    askSakhi: 'ಸಾಖಿಯನ್ನು ಕೇಳಿ',
    typeMessage: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...',
    send: 'ಕಳುಹಿಸಿ',
    analyzing: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    checkSymptoms: 'ರೋಗಲಕ್ಷಣ ಪರಿಶೀಲಿಸಿ',
    verify: 'ಪರಿಶೀಲಿಸಿ',
    enterClaim: 'ಪರಿಶೀಲಿಸಲು ಹೇಳಿಕೆ ನಮೂದಿಸಿ...',
    emergencyNotice: '🚨 ತುರ್ತು: 108 ಕರೆ ಮಾಡಿ',
    disclaimer: 'ಇದು ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ. ಯಾವಾಗಲೂ ನಿಮ್ಮ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    dailyTip: 'ದೈನಂದಿನ ಸಲಹೆ',
    quickActions: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
    recentChats: 'ಇತ್ತೀಚಿನ ಸಂಭಾಷಣೆಗಳು',
    name: 'ಪೂರ್ಣ ಹೆಸರು',
    email: 'ಇಮೇಲ್ ವಿಳಾಸ',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    confirmPassword: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    dueDate: 'ನಿರೀಕ್ಷಿತ ದಿನಾಂಕ',
    language: 'ಆದ್ಯತೆಯ ಭಾಷೆ',
    save: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    error: 'ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    success: 'ಯಶಸ್ವಿ!',
  },
  hi: {
    appName: 'साखी केयर AI',
    tagline: 'स्वस्थ गर्भावस्था के लिए आपकी सहेली',
    startUsing: 'साखी का उपयोग करें',
    watchDemo: 'डेमो देखें',
    getStarted: 'शुरू करें',
    login: 'लॉगिन',
    register: 'पंजीकरण',
    dashboard: 'डैशबोर्ड',
    aiAssistant: 'AI सहायक',
    symptomChecker: 'लक्षण जांचक',
    misinformationCheck: 'भ्रामक जानकारी जांच',
    healthResources: 'स्वास्थ्य संसाधन',
    myPregnancy: 'मेरी गर्भावस्था',
    chatHistory: 'चैट इतिहास',
    profile: 'प्रोफ़ाइल',
    logout: 'लॉगआउट',
    welcome: 'स्वागत',
    weekPregnancy: 'गर्भावस्था का सप्ताह',
    askSakhi: 'साखी से पूछें',
    typeMessage: 'अपना प्रश्न टाइप करें...',
    send: 'भेजें',
    analyzing: 'विश्लेषण हो रहा है...',
    checkSymptoms: 'लक्षण जांचें',
    verify: 'सत्यापित करें',
    enterClaim: 'सत्यापित करने के लिए दावा दर्ज करें...',
    emergencyNotice: '🚨 आपातकाल: 108 पर तुरंत कॉल करें',
    disclaimer: 'यह केवल शैक्षिक उद्देश्यों के लिए है। हमेशा अपने डॉक्टर से परामर्श करें।',
    dailyTip: 'दैनिक सुझाव',
    quickActions: 'त्वरित क्रियाएं',
    recentChats: 'हाल की बातचीत',
    name: 'पूरा नाम',
    email: 'ईमेल पता',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    phone: 'फोन नंबर',
    dueDate: 'अपेक्षित तिथि',
    language: 'पसंदीदा भाषा',
    save: 'परिवर्तन सहेजें',
    loading: 'लोड हो रहा है...',
    error: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
    success: 'सफल!',
  },
  ta: {
    appName: 'சாக்கி கேர் AI',
    tagline: 'ஆரோக்கியமான கர்ப்பத்திற்கு உங்கள் தோழி',
    startUsing: 'சாக்கியைப் பயன்படுத்துங்கள்',
    watchDemo: 'டெமோ பாருங்கள்',
    getStarted: 'தொடங்குங்கள்',
    login: 'உள்நுழைய',
    register: 'பதிவு செய்ய',
    dashboard: 'டாஷ்போர்டு',
    aiAssistant: 'AI உதவியாளர்',
    symptomChecker: 'அறிகுறி சரிபார்ப்பு',
    welcome: 'வரவேற்கிறோம்',
    logout: 'வெளியேறு',
    loading: 'ஏற்றுகிறது...',
    error: 'ஏதோ தவறு. மீண்டும் முயற்சிக்கவும்.',
    success: 'வெற்றி!',
    disclaimer: 'இது கல்வி நோக்கங்களுக்காக மட்டுமே. எப்போதும் உங்கள் மருத்துவரை அணுகுங்கள்.',
  },
  te: {
    appName: 'సాఖి కేర్ AI',
    tagline: 'ఆరోగ్యకరమైన గర్భం కోసం మీ సాథి',
    startUsing: 'సాఖిని ఉపయోగించండి',
    watchDemo: 'డెమో చూడండి',
    getStarted: 'ప్రారంభించండి',
    login: 'లాగిన్',
    register: 'నమోదు',
    dashboard: 'డ్యాష్‌బోర్డ్',
    aiAssistant: 'AI సహాయకుడు',
    symptomChecker: 'లక్షణ తనిఖీ',
    welcome: 'స్వాగతం',
    logout: 'లాగ్అవుట్',
    loading: 'లోడ్ అవుతోంది...',
    error: 'ఏదో తప్పు జరిగింది. మళ్ళీ ప్రయత్నించండి.',
    success: 'విజయం!',
    disclaimer: 'ఇది విద్యా ప్రయోజనాల కోసం మాత్రమే. ఎప్పుడూ మీ వైద్యుడిని సంప్రదించండి.',
  }
};

export const LanguageProvider = ({ children }) => {
  const { user } = useAuth();
  const [lang, setLang] = useState(() => localStorage.getItem('sakhi_lang') || 'en');

  useEffect(() => {
    if (user?.language) setLang(user.language);
  }, [user]);

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem('sakhi_lang', code);
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t, currentLang, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

export default LanguageContext;
