import { Building2, Users, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ExecutiveSummary() {
  const { t } = useLanguage();

  return (
    <section className="py-8 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            {t.executiveSummary.title1}
          </h2>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-8 tracking-wide">
            {t.executiveSummary.title2}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://i.ibb.co/4w9rr8GQ/Imagem-sess-o-2.webp"
                alt="SUPREMUSPORTS Global Platform"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hover:shadow-[0_10px_40px_rgba(198,167,94,0.15)] transition-all duration-300">
              <div className="flex items-center mb-4">
                <Building2 className="text-[#C6A75E] mr-3" size={32} />
                <h3 className="font-orbitron text-3xl md:text-5xl font-bold text-[#C6A75E]">4.700</h3>
              </div>
              <p className="font-inter text-lg text-gray-600">{t.executiveSummary.stores}</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hover:shadow-[0_10px_40px_rgba(198,167,94,0.15)] transition-all duration-300">
              <div className="flex items-center mb-4">
                <Users className="text-[#C6A75E] mr-3" size={32} />
                <h3 className="font-orbitron text-3xl md:text-5xl font-bold text-[#C6A75E]">2.700.000 m²</h3>
              </div>
              <p className="font-inter text-lg text-gray-600">{t.executiveSummary.abl}</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hover:shadow-[0_10px_40px_rgba(198,167,94,0.15)] transition-all duration-300">
              <div className="flex items-center mb-4">
                <TrendingUp className="text-[#C6A75E] mr-3" size={32} />
                <h3 className="font-orbitron text-3xl md:text-5xl font-bold text-[#C6A75E]">US$ 86,4B</h3>
              </div>
              <p className="font-inter text-lg text-gray-600">{t.executiveSummary.revenue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
