import { useLanguage } from '../contexts/LanguageContext';

export default function Impact() {
  const { t } = useLanguage();

  const impactMetrics = [
    { key: 'users' as const },
    { key: 'events' as const },
    { key: 'radius' as const },
    { key: 'jobs' as const },
    { key: 'circulation' as const },
    { key: 'tax' as const },
  ];

  return (
    <section id="impacto" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-[#0B0B0F] mb-6 tracking-wide">
            {t.impact.title}
          </h2>
          <p className="font-inter text-xl text-gray-600 max-w-3xl mx-auto">
            {t.impact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impactMetrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 hover:shadow-[0_20px_60px_rgba(198,167,94,0.2)] hover:border-[#C6A75E]/30 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-center">
                <h3 className="font-orbitron text-xl md:text-5xl font-bold text-[#C6A75E] mb-3">
                  {t.impact.metrics[metric.key].number}
                </h3>
                <p className="font-space text-xl font-semibold text-[#0B0B0F] mb-2">
                  {t.impact.metrics[metric.key].label}
                </p>
                <p className="font-inter text-sm text-gray-600">
                  {t.impact.metrics[metric.key].sublabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-br from-[#0B0B0F] to-[#1C1C22] p-12 rounded-3xl text-center">
          <p className="font-inter text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            {t.impact.quote}
            <span className="text-[#C6A75E] font-semibold">{t.impact.quoteHighlight}</span>."
          </p>
        </div>
      </div>
    </section>
  );
}
