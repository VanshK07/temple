import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { GalleryPage } from './components/GalleryPage';
import { TeachingsPage } from './components/TeachingsPage';
import { DonatePage } from './components/DonatePage';
import { LanguageProvider } from './contexts/LanguageContext';

type Page = 'home' | 'about' | 'gallery' | 'teachings' | 'donate';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'teachings':
        return <TeachingsPage />;
      case 'donate':
        return <DonatePage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        <main>
          {renderPage()}
        </main>
        
        {/* Footer */}
        <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-12 mt-20">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-10">
              <div>
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-400 bg-clip-text text-transparent">Sant Dnyaneshwar Temple</h3>
                <p className="text-gray-300 text-base leading-relaxed">
                  A sacred place of worship and spiritual learning in the heart of Alandi.
                </p>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-400 bg-clip-text text-transparent">Contact</h4>
                <div className="text-gray-300 text-base space-y-2">
                  <p>Alandi, Maharashtra, India</p>
                  <p>Phone: +91 123 456 7890</p>
                  <p>Email: info@santdnyaneshwar.org</p>
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-400 bg-clip-text text-transparent">Temple Timings</h4>
                <div className="text-gray-300 text-base space-y-2">
                  <p>Morning: 6:00 AM - 10:00 AM</p>
                  <p>Evening: 7:00 PM - 8:00 PM</p>
                  <p>Special prayers on festivals</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-base text-gray-400">
              <p>&copy; 2024 Sant Dnyaneshwar Temple. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}

export default App;