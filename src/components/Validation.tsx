import { Shield, Award, Globe as Globe2, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Validation() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            {t.validation.title}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            {t.validation.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Shield className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                {t.validation.legal.title}
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                {t.validation.legal.description}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Award className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                {t.validation.model.title}
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                {t.validation.model.description}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Globe2 className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                {t.validation.global.title}
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                {t.validation.global.description}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <div className="bg-[#C6A75E]/10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Zap className="text-[#C6A75E]" size={32} />
            </div>
            <div>
              <h3 className="font-space text-2xl font-semibold text-[#0B0B0F] mb-4">
                {t.validation.execution.title}
              </h3>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                {t.validation.execution.description}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 md:p-16 rounded-3xl text-center mb-16">
          <blockquote className="font-inter text-2xl md:text-3xl text-gray-200 leading-relaxed max-w-4xl mx-auto mb-6">
            {t.validation.quote}
            <span className="text-[#C6A75E] font-semibold">
              {t.validation.quoteHighlight}
            </span>"
          </blockquote>
          <p className="font-space text-lg text-gray-400">
            {t.validation.quoteAuthor}
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl shadow-xl border border-[#C6A75E]/20">
          <h3 className="font-space text-xl md:text-2xl font-semibold text-white mb-6 text-center">
            {t.validation.corporateTitle}
          </h3>
          <div className="space-y-3 text-gray-300 font-inter text-center max-w-2xl mx-auto">
            <p className="leading-relaxed text-lg">
              {t.validation.holding}
            </p>
            <p className="leading-relaxed text-lg">
              {t.validation.bank}
            </p>
            <p className="leading-relaxed text-lg">
              {t.validation.jurisdiction}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
