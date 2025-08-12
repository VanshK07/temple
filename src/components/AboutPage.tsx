import React from 'react';
import { History, Star, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-6">{t('about.title')}</h1>
          <div className="w-48 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <div 
            className="h-96 bg-cover bg-center rounded-2xl shadow-2xl border-4 border-white/50"
            style={{
              backgroundImage: "url('/about.jpeg')"           }}
          ></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* History */}
          <div className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/50 rounded-xl shadow-xl p-10 border-t-4 border-gradient-to-r from-orange-400 to-red-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center mb-6">
              <History className="w-10 h-10 text-orange-600 mr-4 drop-shadow-sm" />
              <h2 className="text-2xl font-bold text-gray-800">{t('about.history.title')}</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{t('about.history.text')}</p>
          </div>

          {/* Significance */}
          <div className="bg-gradient-to-br from-white via-red-50/30 to-yellow-50/50 rounded-xl shadow-xl p-10 border-t-4 border-gradient-to-r from-orange-400 to-red-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center mb-6">
              <Star className="w-10 h-10 text-orange-600 mr-4 drop-shadow-sm" />
              <h2 className="text-2xl font-bold text-gray-800">{t('about.significance.title')}</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{t('about.significance.text')}</p>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-white via-red-50/30 to-yellow-50/50 rounded-xl shadow-xl p-10 border-t-4 border-gradient-to-r from-orange-400 to-red-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex items-center mb-6">
              <Target className="w-10 h-10 text-orange-600 mr-4 drop-shadow-sm" />
              <h2 className="text-2xl font-bold text-gray-800">{t('about.mission.title')}</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{t('about.mission.text')}</p>
          </div>
        </div>

        {/* Gallery Preview */}
        <div className="bg-gradient-to-br from-white via-orange-50/20 to-yellow-50/30 rounded-2xl shadow-2xl p-10 border border-white/50">
          <h3 className="text-3xl font-bold text-gray-600 mb-10 text-center">Temple Glimpses</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div 
              className="h-56 bg-cover bg-center rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50"
              style={{
                backgroundImage: "url('/about.jpeg')"
              }}
            ></div>
            <div 
              className="h-56 bg-cover bg-center rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50"
              style={{
                backgroundImage: "url('/background.jpeg')"
              }}
            ></div>
            <div 
              className="h-56 bg-cover bg-center rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-white/50"
              style={{
                backgroundImage: "url('/temple.jpeg')"
              }}
            ></div>
          </div>  
        </div>
      </div>
    </div>
  );
};