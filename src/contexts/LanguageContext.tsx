import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'hi' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.teachings': 'Teachings',
    'nav.donate': 'Donate',
    'nav.visit': 'Visit',
    'nav.events': 'Events',
    
    // Homepage
    'home.welcome': 'Welcome to Sant Dnyaneshwar Temple',
    'home.subtitle': 'Experience Divine Grace in Alandi',
    'home.darshan.title': 'Daily Darshan & Aarti Timings',
    'home.morning.darshan': 'Morning Darshan',
    'home.evening.aarti': 'Evening Aarti',
    'home.quote': '"The one who sees the divine in all beings and all beings in the divine, truly understands the essence of life." - Sant Dnyaneshwar',
    'home.upcoming.title': 'Upcoming Festival',
    'home.upcoming.event': 'Kartik Ekadashi Celebration',
    'home.upcoming.date': 'November 25, 2024',
    'home.upcoming.description': 'Join us for the sacred celebration of Kartik Ekadashi with special prayers and bhajans.',
    
    // About
    'about.title': 'About Sant Dnyaneshwar Temple',
    'about.history.title': 'History of Alandi',
    'about.history.text': 'Alandi is a sacred town in Maharashtra where Sant Dnyaneshwar Maharaj took samadhi at the young age of 21. This holy place has been a center of spiritual learning and devotion for over 700 years.',
    'about.significance.title': 'Temple Significance',
    'about.significance.text': 'This temple houses the samadhi of Sant Dnyaneshwar, the great Marathi saint-poet who wrote the Dnyaneshwari, a commentary on the Bhagavad Gita in Marathi verse.',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To preserve and propagate the teachings of Sant Dnyaneshwar, provide spiritual guidance to devotees, and serve humanity through various charitable activities including Annadan and educational programs.',
    
    // Gallery
    'gallery.title': 'Temple Gallery',
    'gallery.photos': 'Photos',
    'gallery.videos': 'Videos',
    'gallery.temple': 'Temple Architecture',
    'gallery.festivals': 'Festival Celebrations',
    'gallery.devotees': 'Devotees',
    'gallery.aarti': 'Daily Aarti',
    'gallery.bhajans': 'Bhajan Sessions',
    'gallery.processions': 'Religious Processions',
    
    // Teachings
    'teachings.title': 'Sacred Teachings',
    'teachings.dnyaneshwari.title': 'From Dnyaneshwari',
    'teachings.dnyaneshwari.text': 'The ultimate truth is that the divine consciousness pervades everything. When one realizes this unity, all differences dissolve and true knowledge dawns.',
    'teachings.abhang.title': 'Abhang by Sant Dnyaneshwar',
    'teachings.abhang.marathi': 'सर्व घटीं हे सारे। ब्रह्म एकही नाना। सत्यें सत्यें सत्यें।',
    'teachings.abhang.meaning': 'Meaning: In all beings, this essence is the same. Brahman is one, though appearing as many. Truth, Truth, Truth.',
    'teachings.discourse.title': 'Daily Discourse',
    'teachings.discourse.text': 'Listen to daily spiritual discourses based on the teachings of Sant Dnyaneshwar and other great saints.',
    
    // Donate
    'donate.title': 'Support Our Temple',
    'donate.why.title': 'Why Donate?',
    'donate.temple.maintenance': 'Temple Maintenance & Repairs',
    'donate.annadan': 'Annadan - Free Food Service',
    'donate.education': 'Educational Programs',
    'donate.charity': 'Charitable Activities',
    'donate.amount.title': 'Donation Amount',
    'donate.custom': 'Custom Amount',
    'donate.upi': 'Pay with UPI',
    'donate.card': 'Pay with Card',
    'donate.thank.you': 'Thank you for your generous donation. May Sant Dnyaneshwar bless you with peace and prosperity.',
    
    // Common
    'time.6am': '6:00 AM',
    'time.7pm': '7:00 PM',
    'time.to': 'to',
    'time.10am': '10:00 AM',
    'time.8pm': '8:00 PM',
    'button.learn.more': 'Learn More',
    'button.donate.now': 'Donate Now',
    'button.view.all': 'View All'
  },
  hi: {
    // Header
    'nav.home': 'होम',
    'nav.about': 'परिचय',
    'nav.gallery': 'गैलेरी',
    'nav.teachings': 'शिक्षाएं',
    'nav.donate': 'दान',
    'nav.visit': 'यात्रा',
    'nav.events': 'कार्यक्रम',
    
    // Homepage
    'home.welcome': 'संत ज्ञानेश्वर मंदिर में आपका स्वागत है',
    'home.subtitle': 'आळंदी में दिव्य कृपा का अनुभव करें',
    'home.darshan.title': 'दैनिक दर्शन और आरती का समय',
    'home.morning.darshan': 'प्रातः दर्शन',
    'home.evening.aarti': 'संध्या आरती',
    'home.quote': '"जो व्यक्ति सभी जीवों में परमात्मा को देखता है और परमात्मा में सभी जीवों को देखता है, वही जीवन के सार को समझता है।" - संत ज्ञानेश्वर',
    'home.upcoming.title': 'आगामी त्योहार',
    'home.upcoming.event': 'कार्तिक एकादशी उत्सव',
    'home.upcoming.date': '25 नवंबर, 2024',
    'home.upcoming.description': 'विशेष प्रार्थनाओं और भजनों के साथ कार्तिक एकादशी के पवित्र उत्सव में शामिल हों।',
    
    // About
    'about.title': 'संत ज्ञानेश्वर मंदिर के बारे में',
    'about.history.title': 'आळंदी का इतिहास',
    'about.history.text': 'आळंदी महाराष्ट्र का एक पवित्र शहर है जहाँ संत ज्ञानेश्वर महाराज ने 21 वर्ष की छोटी उम्र में समाधि ली थी। यह पवित्र स्थान 700 से अधिक वर्षों से आध्यात्मिक शिक्षा और भक्ति का केंद्र रहा है।',
    'about.significance.title': 'मंदिर का महत्व',
    'about.significance.text': 'इस मंदिर में संत ज्ञानेश्वर की समाधि है, जो महान मराठी संत-कवि थे जिन्होंने मराठी छंदों में भगवद्गीता की टीका ज्ञानेश्वरी लिखी थी।',
    'about.mission.title': 'हमारा मिशन',
    'about.mission.text': 'संत ज्ञानेश्वर की शिक्षाओं को संरक्षित और प्रचारित करना, भक्तों को आध्यात्मिक मार्गदर्शन प्रदान करना, और अन्नदान और शिक्षा कार्यक्रमों सहित विभिन्न धर्मार्थ गतिविधियों के माध्यम से मानवता की सेवा करना।',
    
    // Gallery
    'gallery.title': 'मंदिर गैलेरी',
    'gallery.photos': 'तस्वीरें',
    'gallery.videos': 'वीडियो',
    'gallery.temple': 'मंदिर वास्तुकला',
    'gallery.festivals': 'त्योहार समारोह',
    'gallery.devotees': 'भक्तजन',
    'gallery.aarti': 'दैनिक आरती',
    'gallery.bhajans': 'भजन सत्र',
    'gallery.processions': 'धार्मिक जुलूस',
    
    // Teachings
    'teachings.title': 'पवित्र शिक्षाएं',
    'teachings.dnyaneshwari.title': 'ज्ञानेश्वरी से',
    'teachings.dnyaneshwari.text': 'परम सत्य यह है कि दिव्य चेतना सब कुछ में व्याप्त है। जब व्यक्ति को इस एकता का एहसास होता है, तो सभी भेद मिट जाते हैं और सच्चा ज्ञान उदय होता है।',
    'teachings.abhang.title': 'संत ज्ञानेश्वर का अभंग',
    'teachings.abhang.marathi': 'सर्व घटीं हे सारे। ब्रह्म एकही नाना। सत्यें सत्यें सत्यें।',
    'teachings.abhang.meaning': 'अर्थ: सभी जीवों में यही सार समान है। ब्रह्म एक है, यद्यपि अनेक रूप में दिखाई देता है। सत्य, सत्य, सत्य।',
    'teachings.discourse.title': 'दैनिक प्रवचन',
    'teachings.discourse.text': 'संत ज्ञानेश्वर और अन्य महान संतों की शिक्षाओं पर आधारित दैनिक आध्यात्मिक प्रवचन सुनें।',
    
    // Donate
    'donate.title': 'हमारे मंदिर की सहायता करें',
    'donate.why.title': 'दान क्यों करें?',
    'donate.temple.maintenance': 'मंदिर रखरखाव और मरम्मत',
    'donate.annadan': 'अन्नदान - निःशुल्क भोजन सेवा',
    'donate.education': 'शिक्षा कार्यक्रम',
    'donate.charity': 'धर्मार्थ गतिविधियाँ',
    'donate.amount.title': 'दान राशि',
    'donate.custom': 'कस्टम राशि',
    'donate.upi': 'UPI से भुगतान करें',
    'donate.card': 'कार्ड से भुगतान करें',
    'donate.thank.you': 'आपके उदार दान के लिए धन्यवाद। संत ज्ञानेश्वर आपको शांति और समृद्धि का आशीर्वाद दें।',
    
    // Common
    'time.6am': '6:00 सुबह',
    'time.7pm': '7:00 शाम',
    'time.to': 'से',
    'time.10am': '10:00 सुबह',
    'time.8pm': '8:00 शाम',
    'button.learn.more': 'और जानें',
    'button.donate.now': 'अभी दान करें',
    'button.view.all': 'सभी देखें'
  },
  mr: {
    // Header
    'nav.home': 'मुख्यपृष्ठ',
    'nav.about': 'परिचय',
    'nav.gallery': 'चित्रशाळा',
    'nav.teachings': 'शिकवणी',
    'nav.donate': 'दान',
    'nav.visit': 'भेट',
    'nav.events': 'कार्यक्रम',
    
    // Homepage
    'home.welcome': 'संत ज्ञानेश्वर मंदिरात आपले स्वागत',
    'home.subtitle': 'आळंदीत दिव्य कृपेचा अनुभव घ्या',
    'home.darshan.title': 'दैनंदिन दर्शन आणि आरती वेळ',
    'home.morning.darshan': 'सकाळी दर्शन',
    'home.evening.aarti': 'संध्याकाळी आरती',
    'home.quote': '"जो व्यक्ती सर्व जीवांमध्ये परमात्म्याला पाहतो आणि परमात्म्यामध्ये सर्व जीवांना पाहतो, तोच जीवनाचे सार समजतो।" - संत ज्ञानेश्वर',
    'home.upcoming.title': 'आगामी सण',
    'home.upcoming.event': 'कार्तिक एकादशी उत्सव',
    'home.upcoming.date': '25 नोव्हेंबर, 2024',
    'home.upcoming.description': 'विशेष प्रार्थना आणि भजनांसह कार्तिक एकादशीच्या पवित्र उत्सवात सहभागी व्हा।',
    
    // About
    'about.title': 'संत ज्ञानेश्वर मंदिराविषयी',
    'about.history.title': 'आळंदीचा इतिहास',
    'about.history.text': 'आळंदी हे महाराष्ट्रातील एक पवित्र शहर आहे जिथे संत ज्ञानेश्वर महाराजांनी वयाच्या 21 व्या वर्षी समाधी घेतली. हे पवित्र स्थान 700 वर्षांहून अधिक काळ आध्यात्मिक शिक्षण आणि भक्तीचे केंद्र आहे.',
    'about.significance.title': 'मंदिराचे महत्त्व',
    'about.significance.text': 'या मंदिरात संत ज्ञानेश्वरांची समाधी आहे, जे महान मराठी संत-कवी होते ज्यांनी भगवद्गीतेवर मराठी छंदात टीका म्हणजे ज्ञानेश्वरी लिहिली.',
    'about.mission.title': 'आमचे ध्येय',
    'about.mission.text': 'संत ज्ञानेश्वरांच्या शिकवणींचे संरक्षण आणि प्रसार करणे, भक्तांना आध्यात्मिक मार्गदर्शन देणे, आणि अन्नदान आणि शैक्षणिक कार्यक्रमांसह विविध धर्मादाय कार्यांद्वारे मानवतेची सेवा करणे.',
    
    // Gallery
    'gallery.title': 'मंदिर चित्रशाळा',
    'gallery.photos': 'छायाचित्रे',
    'gallery.videos': 'व्हिडिओ',
    'gallery.temple': 'मंदिर स्थापत्य',
    'gallery.festivals': 'सणोत्सव',
    'gallery.devotees': 'भक्तगण',
    'gallery.aarti': 'दैनंदिन आरती',
    'gallery.bhajans': 'भजन सत्र',
    'gallery.processions': 'धार्मिक मिरवणुका',
    
    // Teachings
    'teachings.title': 'पवित्र शिकवणी',
    'teachings.dnyaneshwari.title': 'ज्ञानेश्वरीतून',
    'teachings.dnyaneshwari.text': 'परम सत्य हे आहे की दिव्य चैतन्य सर्वत्र व्यापून आहे. जेव्हा व्यक्तीला या एकतेची जाणीव होते, तेव्हा सर्व भेद नाहीसे होतात आणि खरे ज्ञान प्रकाशमान होते.',
    'teachings.abhang.title': 'संत ज्ञानेश्वरांचा अभंग',
    'teachings.abhang.marathi': 'सर्व घटीं हे सारे। ब्रह्म एकही नाना। सत्यें सत्यें सत्यें।',
    'teachings.abhang.meaning': 'अर्थ: सर्व जीवांमध्ये हेच सार समान आहे. ब्रह्म एकच आहे, जरी तो अनेक रूपात दिसत असला तरी. सत्य, सत्य, सत्य.',
    'teachings.discourse.title': 'दैनंदिन प्रवचन',
    'teachings.discourse.text': 'संत ज्ञानेश्वर आणि इतर महान संतांच्या शिकवणीवर आधारित दैनंदिन आध्यात्मिक प्रवचन ऐका.',
    
    // Donate
    'donate.title': 'आमच्या मंदिराला पाठिंबा द्या',
    'donate.why.title': 'दान का करावे?',
    'donate.temple.maintenance': 'मंदिराची देखभाल आणि दुरुस्ती',
    'donate.annadan': 'अन्नदान - मोफत जेवण सेवा',
    'donate.education': 'शैक्षणिक कार्यक्रम',
    'donate.charity': 'धर्मादाय कार्ये',
    'donate.amount.title': 'दानाची रक्कम',
    'donate.custom': 'इच्छित रक्कम',
    'donate.upi': 'UPI ने पेमेंट करा',
    'donate.card': 'कार्डने पेमेंट करा',
    'donate.thank.you': 'तुमच्या उदार दानाबद्दल धन्यवाद. संत ज्ञानेश्वर तुम्हाला शांती आणि समृद्धीचा आशीर्वाद देवो.',
    
    // Common
    'time.6am': '६:०० सकाळी',
    'time.7pm': '७:०० संध्याकाळी',
    'time.to': 'ते',
    'time.10am': '१०:०० सकाळी',
    'time.8pm': '८:०० संध्याकाळी',
    'button.learn.more': 'अधिक जाणून घ्या',
    'button.donate.now': 'आता दान करा',
    'button.view.all': 'सर्व पहा'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};