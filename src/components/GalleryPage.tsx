import React, { useState } from 'react';
import { Play, Image as ImageIcon, Video } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');

  const photos = [
    {
      url: "temple.jpeg",
      title: t('gallery.temple'),
      category: 'temple'
    },
    {
      url: "about.jpeg",
      title: t('gallery.festivals'),
      category: 'festival'
    },
    {
      url: "background.jpeg",
      title: t('gallery.devotees'),
      category: 'devotees'
    },
    {
      url: "background.jpeg",
      title: t('gallery.temple'),
      category: 'temple'
    },
    {
      url: "about.jpeg",
      title: t('gallery.festivals'),
      category: 'festival'
    },
    {
      url: "temple.jpeg",
      title: t('gallery.devotees'),
      category: 'devotees'
    }
  ];

  const videos = [
    {
      thumbnail: "temple.jpeg",
      title: t('gallery.aarti'),
      duration: '15:30'
    },
    {
      thumbnail: "about.jpeg",
      title: t('gallery.bhajans'),
      duration: '25:15'
    },
    {
      thumbnail: "background.jpeg",
      title: t('gallery.processions'),
      duration: '12:45'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-6">{t('gallery.title')}</h1>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-gradient-to-r from-white to-orange-50/50 rounded-xl shadow-xl p-2 flex border border-orange-200/50">
            <button
              onClick={() => setActiveTab('photos')}
              className={`flex items-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'photos'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
              }`}
            >
              <ImageIcon className="w-6 h-6 mr-3" />
              {t('gallery.photos')}
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'videos'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
              }`}
            >
              <Video className="w-6 h-6 mr-3" />
              {t('gallery.videos')}
            </button>
          </div>
        </div>

        {/* Photos Grid */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((photo, index) => (
              <div key={index} className="group cursor-pointer transform hover:scale-105 transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/50">
                  <div
                    className="h-72 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${photo.url})` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                    <h3 className="font-bold text-lg drop-shadow-lg">{photo.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Videos Grid */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div key={index} className="group cursor-pointer transform hover:scale-105 transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/50">
                  <div
                    className="h-72 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  ></div>
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-gradient-to-br from-white to-orange-50 rounded-full p-6 group-hover:scale-125 transition-all duration-300 shadow-2xl">
                      <Play className="w-10 h-10 text-orange-600 ml-1 drop-shadow-sm" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-black/80 to-black/60 text-white text-sm px-3 py-2 rounded-lg font-medium backdrop-blur-sm">
                    {video.duration}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                    <h3 className="font-bold text-lg drop-shadow-lg">{video.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};