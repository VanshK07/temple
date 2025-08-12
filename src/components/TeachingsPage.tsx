import React from 'react';
import { BookOpen, Music, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const TeachingsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-yellow-600 bg-clip-text text-transparent mb-6">{t('teachings.title')}</h1>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {/* Dnyaneshwari Teaching */}
          <div className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/50 rounded-xl shadow-2xl p-10 border-l-4 border-gradient-to-b from-orange-400 to-red-500">
            <div className="flex items-center mb-6">
              <BookOpen className="w-10 h-10 text-orange-600 mr-4 drop-shadow-sm" />
              <h2 className="text-3xl font-bold text-gray-800">{t('teachings.dnyaneshwari.title')}</h2>
            </div>
            <div className="bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-50 p-8 rounded-xl shadow-inner border border-orange-200/50">
              <p className="text-gray-800 text-xl italic leading-relaxed font-medium">
                "{t('teachings.dnyaneshwari.text')}"
              </p>
            </div>
          </div>

          {/* Abhang Section */}
          <div className="bg-gradient-to-br from-white via-red-50/30 to-yellow-50/50 rounded-xl shadow-2xl p-10 border-l-4 ">
            <div className="flex items-center mb-6">
              <Music className="w-10 h-10 text-red-600 mr-4 drop-shadow-sm" />
              <h2 className="text-3xl font-bold text-gray-800">{t('teachings.abhang.title')}</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              <div className="bg-gradient-to-br from-white-100 via-red-50 to-yellow -50 p-8 rounded-xl shadow-inner border border-red-200/50">
                <h3 className="font-bold text-red-900 mb-6 text-xl">Abhang in Marathi</h3>
                <p className="text-3xl text-gray-900 font-semibold devanagari leading-relaxed mb-6">
                  {t('teachings.abhang.marathi')}
                </p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 via-orange-50 to-yellow-50 p-8 rounded-xl shadow-inner border border-yellow-200/50">
                <h3 className="font-bold text-orange-900 mb-6 text-xl">Meaning</h3>
                <p className="text-gray-800 leading-relaxed text-lg font-medium">
                  {t('teachings.abhang.meaning')}
                </p>
              </div>
            </div>
          </div>

          {/* Daily Discourse */}
          <div className="bg-gradient-to-br from-white via-yellow-50/30 to-amber-50/50 rounded-xl shadow-2xl p-10 border-l-4 border-gradient-to-b from-yellow-400 to-amber-500">
            <div className="flex items-center mb-6">
              <Volume2 className="w-10 h-10 text-yellow-600 mr-4 drop-shadow-sm" />
              <h2 className="text-3xl font-bold text-gray-800">{t('teachings.discourse.title')}</h2>
            </div>
            <div className="bg-gradient-to-br from-yellow-100 via-amber-50 to-yellow-50 p-8 rounded-xl shadow-inner border border-yellow-200/50">
              <p className="text-gray-800 leading-relaxed mb-8 text-lg font-medium">
                {t('teachings.discourse.text')}
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-8 py-4 rounded-xl font-bold hover:from-yellow-600 hover:to-amber-700 transition-all duration-300 flex items-center justify-center shadow-lg transform hover:scale-105">
                  <Volume2 className="w-6 h-6 mr-3" />
                  Today's Discourse
                </button>
                <button className="bg-[#FFF44F] text-white px-8 py-4 rounded-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 flex items-center justify-center shadow-lg transform hover:scale-105">
                  <Music className="w-6 h-6 mr-3" />
                  Bhajan Collection
                </button>
              </div>
            </div>
          </div>

          {/* Additional Teachings Grid */}
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gradient-to-br from-white via-orange-50/20 to-yellow-50/30 rounded-xl shadow-xl p-8 border border-white/50 transform hover:scale-105 transition-all duration-300">
              <div 
                className="h-56 bg-cover bg-center rounded-xl mb-6 shadow-lg border-2 border-white/50"
                style={{
                  backgroundImage: "url('/background.jpeg')"
                }}
              ></div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Weekly Satsang</h3>
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">Join our weekly spiritual gatherings where we explore the deeper meanings of Sant Dnyaneshwar's teachings.</p>
              <button className="text-orange-600 font-bold hover:text-orange-700 transition-colors text-lg">
                Learn More →
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-white via-orange-50/20 to-yellow-50/30 rounded-xl shadow-xl p-8 border border-white/50 transform hover:scale-105 transition-all duration-300">
              <div 
                className="h-56 bg-cover bg-center rounded-xl mb-6 shadow-lg border-2 border-white/50"
                style={{
                  backgroundImage: "url('/about.jpeg')"
                }}
              ></div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Meditation Sessions</h3>
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">Experience inner peace through guided meditation sessions based on traditional practices.</p>
              <button className="text-orange-600 font-bold hover:text-orange-700 transition-colors text-lg">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};