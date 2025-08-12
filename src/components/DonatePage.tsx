import React, { useState } from 'react';
import { IndianRupee, Utensils, GraduationCap, Users, QrCode } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const DonatePage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);

  const predefinedAmounts = [100, 500, 1000, 2500];

  const causes = [
    {
      icon: IndianRupee,
      title: t('donate.temple.maintenance'),
      color: 'text-orange-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: Utensils,
      title: t('donate.annadan'),
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: GraduationCap,
      title: t('donate.education'),
      color: 'text-orange-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Users,
      title: t('donate.charity'),
      color: 'text-orange-600',
      bgColor: 'bg-green-50'
    }
  ];

  const handleDonate = () => {
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 3000);
  };

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 flex items-center justify-center py-12">
        <div className="max-w-md mx-auto bg-gradient-to-br from-white to-green-50 rounded-xl shadow-2xl p-10 text-center border border-green-200/50">
          <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <IndianRupee className="w-10 h-10 text-green-700" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6 bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Thank You!</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {t('donate.thank.you')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-6">{t('donate.title')}</h1>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
        </div> */}

        {/* Why Donate Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{t('donate.why.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {causes.map((cause, index) => {
              const Icon = cause.icon;
              return (
                <div key={index} className={`${cause.bgColor} p-8 rounded-xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
                  <div className="flex items-center">
                    <Icon className={`w-10 h-10 ${cause.color} mr-5 drop-shadow-sm`} />
                    <h3 className="text-xl font-bold text-gray-800">{cause.title}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/50 rounded-xl shadow-2xl p-10 border border-white/50">
          {/* <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('donate.amount.title')}</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {predefinedAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
                className={`p-6 border-2 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                  selectedAmount === amount
                    ? 'border-orange-500 bg-gradient-to-br from-orange-100 to-yellow-100 text-orange-800 shadow-lg'
                    : 'border-gray-300 hover:border-orange-400 text-gray-700 bg-white hover:shadow-md'
                }`}
              >
                ₹{amount}
              </button>
            ))}
          </div>

          Custom Amount
          <div className="mb-10">
            <label className="block text-lg font-semibold text-gray-800 mb-3">
              {t('donate.custom')}
            </label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              placeholder="Enter amount in ₹" 
              className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all duration-300 text-lg font-medium bg-white/80"
            />
          </div> */}

          {/* QR Code Payment */}
          <div className="text-center">
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-xl border-2 border-orange-200 inline-block">
              <div className="flex items-center justify-center mb-6">
                <QrCode className="w-8 h-8 text-orange-600 mr-3" />
                <h4 className="text-2xl font-bold text-gray-800">Scan to Donate</h4>
              </div>
              
              {/* QR Code Placeholder */}
              <div className="w-64 h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-6 mx-auto border-4 border-orange-300">
                <div className="text-center">
                       <img
                         src="/qr.jpg"
                         alt="QR Code"
                         className="w-32 h-32 mx-auto mb-4"
                        />
  <p className="text-gray-600 font-medium">QR Code for UPI Payment</p>
  <p className="text-sm text-gray-500 mt-2">temple@upi</p>
</div>
              </div>
              
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold text-lg">Scan with any UPI app:</p>
                <div className="flex justify-center space-x-4 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">PhonePe</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">Google Pay</span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">Paytm</span>
                </div>
              </div>
              
              <button
                onClick={handleDonate}
                className="mt-6 bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 px-8 rounded-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg transform hover:scale-105"
              >
                I have donated
              </button>
            </div>
          </div>
        </div>

        {/* Impact Statement */}
        <div className="mt-16 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 rounded-2xl shadow-2xl p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <h3 className="text-3xl font-bold mb-8 relative z-10 drop-shadow-lg">Your Contribution Makes a Difference</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 relative z-10">
            <div>
              <div className="text-5xl font-bold mb-2 drop-shadow-lg">500+</div>
              <div className="text-lg opacity-95 font-medium">Daily meals served</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 drop-shadow-lg">50+</div>
              <div className="text-lg opacity-95 font-medium">Students supported</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 drop-shadow-lg">1000+</div>
              <div className="text-lg opacity-95 font-medium">Families helped monthly</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};