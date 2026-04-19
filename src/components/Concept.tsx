import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Concept() {
  const { t } = useLanguage();

  return (
    <section className="py-8 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-[#0B0B0F] mb-4 leading-tight">
              {t.concept.title1}
            </h2>
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-[#C6A75E] mb-8 leading-tight">
              {t.concept.title2}
            </h3>

            <div className="space-y-4 mb-8">
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                {t.concept.paragraph1}
              </p>
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                {t.concept.paragraph2}
              </p>
              <p className="font-inter text-base md:text-lg text-gray-700 leading-relaxed">
                {t.concept.paragraph3}
              </p>
            </div>

            <button className="group bg-[#C6A75E] text-[#0B0B0F] px-10 py-4 rounded-full font-inter font-semibold text-base hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.5)] hover:scale-105 inline-flex items-center">
              {t.concept.exploreBtn}
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
            </button>
          </div>

          <div className="flex justify-center items-center">
            <img
              src="https://i.ibb.co/XrRCtSH1/Imagem-sess-o-3.webp"
              alt="Plataforma de Negócios Global"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
