import { MapPin, Zap, Square, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PrincipidoTouros() {
  const { language } = useLanguage();

  const content = {
    pt: {
      tag: 'Complexo Esportivo Extraordinário',
      title: 'Principado de Touros',
      subtitle: 'Uma propriedade de 30 milhões de metros quadrados no Rio Grande do Norte, exatamente 60 km da cidade de Natal, hosting do circuito de Grand Prix de 7,5 km para até 65 voltas, integrando um ecossistema completo de esportes de alto desempenho, turismo e inovação.',
      location: '60 km de Natal, Rio Grande do Norte',
      features: [
        {
          icon: Square,
          title: 'Área Monumental',
          description: '30 milhões de metros quadrados de propriedade estrategicamente localizada, oferecendo espaço ilimitado para desenvolvimento de infraestrutura de classe mundial.',
        },
        {
          icon: Zap,
          title: 'Circuito Grand Prix Integrado',
          description: 'Pista de 7,5 km com capacidade para 65 voltas de competição, permitindo eventos de múltiplas categorias simultâneas e treinamentos contínuos.',
        },
        {
          icon: Target,
          title: 'Ecossistema de Esportes',
          description: 'Instalações para karting, motociclismo, testes automotivos, aviação desportiva e diversas modalidades de alto desempenho integradas harmoniosamente.',
        },
        {
          icon: MapPin,
          title: 'Conectividade Estratégica',
          description: 'Localização otimizada a 60 km de Natal, com acesso via aeroporto internacional, facilitando participação de atletas e espectadores globais.',
        },
      ],
      highlights: [
        { value: '30M', label: 'm² de Propriedade' },
        { value: '60km', label: 'de Natal' },
        { value: '7,5km', label: 'Circuito' },
        { value: '65', label: 'Voltas Máximas' },
      ],
      descriptionItems: [
        'Ambiente de desenvolvimento contínuo para atletas emergentes e consolidados',
        'Infraestrutura hoteleira, residencial e de entretenimento integrada',
        'Centro tecnológico para pesquisa em desempenho humano e veicular',
        'Sustentabilidade através de integração com sistema de energia renovável do SUPREMUSPORTS',
      ],
    },
    en: {
      tag: 'Extraordinary Sports Complex',
      title: 'Principado de Touros',
      subtitle: 'A property of 30 million square meters in Rio Grande do Norte, exactly 60 km from the city of Natal, hosting the 7.5 km Grand Prix circuit for up to 65 laps, integrating a complete ecosystem of high-performance sports, tourism and innovation.',
      location: '60 km from Natal, Rio Grande do Norte',
      features: [
        {
          icon: Square,
          title: 'Monumental Area',
          description: '30 million square meters of strategically located property, offering unlimited space for world-class infrastructure development.',
        },
        {
          icon: Zap,
          title: 'Integrated Grand Prix Circuit',
          description: 'A 7.5 km track with capacity for 65 competition laps, allowing multiple simultaneous category events and continuous training.',
        },
        {
          icon: Target,
          title: 'Sports Ecosystem',
          description: 'Facilities for karting, motorcycling, automotive testing, sports aviation and various high-performance modalities harmoniously integrated.',
        },
        {
          icon: MapPin,
          title: 'Strategic Connectivity',
          description: 'Location optimized 60 km from Natal, with access via international airport, facilitating participation of global athletes and spectators.',
        },
      ],
      highlights: [
        { value: '30M', label: 'm² Property' },
        { value: '60km', label: 'from Natal' },
        { value: '7.5km', label: 'Circuit' },
        { value: '65', label: 'Maximum Laps' },
      ],
      descriptionItems: [
        'Continuous development environment for emerging and established athletes',
        'Integrated hotel, residential and entertainment infrastructure',
        'Technology center for research in human and vehicle performance',
        'Sustainability through integration with SUPREMUSPORTS renewable energy system',
      ],
    },
  };

  const c = content[language];

  return (
    <section id="principado-touros" className="py-16 md:py-24 bg-gradient-to-b from-[#0B0B0F] to-[#1C1C22]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block font-inter text-sm font-semibold text-[#C6A75E] tracking-widest uppercase mb-4 border border-[#C6A75E]/30 px-4 py-1.5 rounded-full">
            {c.tag}
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4 tracking-wide leading-tight">
            {c.title}
          </h2>
          <p className="font-space text-lg text-[#C6A75E] mb-6 tracking-wide">
            {c.location}
          </p>
          <p className="font-inter text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="mb-16 rounded-3xl overflow-hidden group">
          <img
            src="https://i.ibb.co/S73FRnRV/principado-de-touros.jpg"
            alt="Principado de Touros"
            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {c.highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] border border-[#C6A75E]/20 rounded-2xl p-6 text-center hover:border-[#C6A75E]/50 transition-all duration-300"
            >
              <p className="font-orbitron text-2xl md:text-3xl font-bold text-[#C6A75E] mb-2">
                {item.value}
              </p>
              <p className="font-inter text-sm text-gray-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {c.features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20 hover:border-[#C6A75E]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.15)] hover:-translate-y-1"
            >
              <div className="bg-[#C6A75E]/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C6A75E]/20 transition-all duration-300">
                <feature.icon className="text-[#C6A75E]" size={28} />
              </div>
              <h3 className="font-space text-lg font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="font-inter text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-12 rounded-3xl border border-[#C6A75E]/20">
          <h3 className="font-space text-2xl font-bold text-white mb-8 text-center">
            {language === 'pt' ? 'Pilares do Principado' : 'Pillars of Principado'}
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {c.descriptionItems.map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-[#C6A75E] rounded-full mt-2 flex-shrink-0" />
                <p className="font-inter text-gray-300 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
