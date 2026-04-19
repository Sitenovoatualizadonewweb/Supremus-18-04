import { TrendingUp, DollarSign, BarChart3, PieChart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Investment() {
  const { t, language } = useLanguage();

  const getMemoLink = () => {
    const messages = {
      pt: 'Olá, gostaria de receber o memorando confidencial do SUPREMUSPORTS AAA+',
      en: 'Hello, I would like to receive the confidential memorandum of SUPREMUSPORTS AAA+'
    };

    return `https://wa.me/5581986891496?text=${encodeURIComponent(messages[language])}`;
  };

  return (
    <section id="investimento" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            {t.investment.title}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            {t.investment.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-br from-[#C6A75E] to-[#d4b76e] p-12 rounded-3xl shadow-2xl text-center">
            <DollarSign className="text-[#0B0B0F] mx-auto mb-6" size={48} />
            <h3 className="font-inter text-lg text-[#0B0B0F]/80 mb-3 font-medium">
              {t.investment.totalInvestment}
            </h3>
            <p className="font-orbitron text-5xl md:text-6xl font-bold text-[#0B0B0F]">
              US$ 15B
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl shadow-2xl text-center">
            <TrendingUp className="text-[#C6A75E] mx-auto mb-6" size={48} />
            <h3 className="font-inter text-lg text-gray-400 mb-3 font-medium">
              {t.investment.revenueYear1}
            </h3>
            <p className="font-orbitron text-5xl md:text-6xl font-bold text-[#C6A75E]">
              US$ 280,8B
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-12 rounded-3xl shadow-xl mb-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start">
                <BarChart3 className="text-[#C6A75E] mr-4 mt-1" size={32} />
                <div>
                  <h4 className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                    {t.investment.netProfit}
                  </h4>
                  <p className="font-orbitron text-4xl font-bold text-[#C6A75E]">
                    US$ 196,56B
                  </p>
                  <p className="font-inter text-gray-600 mt-2">
                    {t.investment.netProfitDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <PieChart className="text-[#C6A75E] mr-4 mt-1" size={32} />
                <div>
                  <h4 className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                    {t.investment.opex}
                  </h4>
                  <p className="font-orbitron text-4xl font-bold text-[#C6A75E]">
                    30%
                  </p>
                  <p className="font-inter text-gray-600 mt-2">
                    {t.investment.opexDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl text-center">
          <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-6">
            {t.investment.returnTitle}
          </h3>
          <p className="font-inter text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            {t.investment.returnDesc}
          </p>
          <a
            href={getMemoLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#C6A75E] text-[#0B0B0F] px-12 py-5 rounded-full font-inter font-semibold text-lg hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.5)] hover:scale-105"
          >
            {t.investment.memoBtn}
          </a>
        </div>
      </div>
    </section>
  );
}
