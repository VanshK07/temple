import React from 'react';
import { Clock, MapPin, Calendar, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
     <section className="relative h-[650px] bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
  <div 
    className="absolute inset-0 bg-cover bg-center opacity-80"
    style={{
      backgroundImage: "url('/background.jpeg')",
      backgroundPosition: "center 30%", 
      backgroundSize: "cover"
    }}
  ></div>

  {/* Parent flex to center vertically, align left */}
  <div className="relative z-10 h-full flex items-center pl-12 text-white">
    <div className="text-left max-w-5xl">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-200 via-white to-yellow-200 bg-clip-text text-transparent drop-shadow-2xl">
        {t('home.welcome')}
      </h1>
      <p className="text-xl md:text-3xl opacity-95 font-light tracking-wide drop-shadow-lg">
        {t('home.subtitle')}
      </p>
    </div>
  </div>
</section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Links */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { key: 'visit', icon: MapPin, label: t('nav.visit') },
              { key: 'donate', icon: Heart, label: t('nav.donate') },
              { key: 'teachings', icon: Calendar, label: t('nav.teachings') },
              { key: 'gallery', icon: Clock, label: t('nav.events') }
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => onNavigate(key === 'visit' ? 'about' : key)}
                className="bg-gradient-to-br from-white to-orange-50/50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-gradient-to-b from-orange-400 to-yellow-500 group transform hover:-translate-y-1"
              >
                <Icon className="w-10 h-10 text-orange-600 mx-auto mb-4 group-hover:scale-125 transition-all duration-300 drop-shadow-sm" />
                <span className="text-gray-800 font-semibold text-lg">{label}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Darshan Timings */}
          <section className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/50 rounded-xl shadow-xl p-8 border-t-4 border-gradient-to-r from-orange-400 to-red-500">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Clock className="w-7 h-7 text-orange-600 mr-3 drop-shadow-sm" />
                {t('home.darshan.title')}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-50 p-6 rounded-xl shadow-md border border-orange-200/50">
                  <h3 className="font-bold text-orange-900 mb-3 text-lg">{t('home.morning.darshan')}</h3>
                  <p className="text-gray-800 font-medium text-lg">{t('time.6am')} {t('time.to')} {t('time.10am')}</p>
                </div>
                <div className="bg-gradient-to-br from-red-100 via-orange-50 to-red-50 p-6 rounded-xl shadow-md border border-red-200/50">
                  <h3 className="font-bold text-red-900 mb-3 text-lg">{t('home.evening.aarti')}</h3>
                  <p className="text-gray-800 font-medium text-lg">{t('time.7pm')} {t('time.to')} {t('time.8pm')}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Upcoming Event */}
          <section>
            <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 text-white rounded-xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6 flex items-center drop-shadow-lg">
                <Calendar className="w-6 h-6 mr-3" />
                {t('home.upcoming.title')}
              </h2>
              <div className="space-y-3">
                <h3 className="font-bold text-lg">{t('home.upcoming.event')}</h3>
                <p className="text-base opacity-95 font-medium">{t('home.upcoming.date')}</p>
                <p className="text-sm opacity-90 leading-relaxed">{t('home.upcoming.description')}</p>
              </div>
              <button 
                onClick={() => onNavigate('gallery')}
                className="mt-6 bg-white/95 text-orange-700 px-6 py-3 rounded-lg font-semibold hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                {t('button.learn.more')}
              </button>
            </div>
          </section>
        </div>

        {/* Quote Section */}
        <section className="mt-16">
          <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 text-white rounded-xl shadow-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <blockquote className="text-xl md:text-2xl italic mb-6 relative z-10 font-light leading-relaxed drop-shadow-lg text-center">
              {t('home.quote')}
            </blockquote>
          </div>
        </section>

        {/* Action Buttons */}
        <section className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onNavigate('about')}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-10 py-4 rounded-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-xl transform hover:scale-105 hover:shadow-2xl"
            >
              {t('button.learn.more')}
            </button>
            <button
              onClick={() => onNavigate('donate')}
             className="bg-[#FFF44F] text-gray-900 px-10 py-4 rounded-xl font-bold hover:bg-[#FFEA00] transition-all duration-300 shadow-md transform hover:scale-105 hover:shadow-2xl"
            >
              {t('button.donate.now')}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};