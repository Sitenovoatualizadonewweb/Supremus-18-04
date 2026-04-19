import { Gauge, Trophy, Zap, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function GrandPrixCircuit() {
  const { language } = useLanguage();

  const content = {
    pt: {
      tag: 'Autódromo Internacional',
      title: 'Circuito de Grand Prix',
      distance: '7,5 km',
      location: 'Paraty, Rio de Janeiro',
      subtitle: 'Uma das pistas mais desafiadoras e emocionantes da América Latina, traçado por especialistas internacionais com características de circuito F1, oferecendo experiência de pilotagem de classe mundial.',
      features: [
        {
          icon: Gauge,
          title: 'Traçado Profissional',
          description: 'Pista de 7,5 km projetada por engenheiros de renome internacional, com curvas técnicas e retas de alta velocidade equivalentes a padrões de Fórmula 1.',
        },
        {
          icon: Trophy,
          title: 'Campeonatos Internacionais',
          description: 'Capacidade para sediar competições de âmbito mundial, incluindo evento anual de Grand Prix com participação de pilotos profissionais globais.',
        },
        {
          icon: Zap,
          title: 'Infraestrutura de Ponta',
          description: 'Boxes, paddock, áreas de serviços e hospitais de corrida equipados com tecnologia de última geração para eventos de máximo nível.',
        },
        {
          icon: Users,
          title: 'Público & Experiência',
          description: 'Capacidade para 250 mil espectadores com arquibancadas premium, áreas de VIP e pistas de experiência para simuladores de corrida.',
        },
      ],
      specs: [
        { label: 'Extensão da Pista', value: '7,5 km' },
        { label: 'Voltas Máximas', value: '65 voltas' },
        { label: 'Capacidade de Público', value: '250.000' },
        { label: 'Nível Competitivo', value: 'F1' },
      ],
    },
    en: {
      tag: 'International Autodrome',
      title: 'Grand Prix Circuit',
      distance: '7.5 km',
      location: 'Paraty, Rio de Janeiro',
      subtitle: 'One of the most challenging and exciting tracks in Latin America, designed by international specialists with F1-class characteristics, offering world-class driving experience.',
      features: [
        {
          icon: Gauge,
          title: 'Professional Circuit',
          description: 'A 7.5 km track designed by renowned international engineers, with technical turns and high-speed straights equivalent to Formula 1 standards.',
        },
        {
          icon: Trophy,
          title: 'International Championships',
          description: 'Capacity to host world-class competitions, including annual Grand Prix event with participation of global professional drivers.',
        },
        {
          icon: Zap,
          title: 'Cutting-Edge Infrastructure',
          description: 'Pit boxes, paddock, service areas and race hospitals equipped with state-of-the-art technology for top-level events.',
        },
        {
          icon: Users,
          title: 'Public & Experience',
          description: 'Capacity for 250 thousand spectators with premium grandstands, VIP areas and driving experience simulators.',
        },
      ],
      specs: [
        { label: 'Track Length', value: '7.5 km' },
        { label: 'Maximum Laps', value: '65 laps' },
        { label: 'Spectator Capacity', value: '250,000' },
        { label: 'Competition Level', value: 'F1' },
      ],
    },
  };

  const c = content[language];

  return (
    <section id="grandprix" className="py-16 md:py-24 bg-[#0B0B0F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block font-inter text-sm font-semibold text-[#C6A75E] tracking-widest uppercase mb-4 border border-[#C6A75E]/30 px-4 py-1.5 rounded-full">
            {c.tag}
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4 tracking-wide leading-tight">
            {c.title}
          </h2>
          <p className="font-space text-lg text-[#C6A75E] mb-6 tracking-wide">
            {c.distance} - {c.location}
          </p>
          <p className="font-inter text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="mb-16 rounded-3xl overflow-hidden group">
          <img
            src="https://i.ibb.co/HLfgv4PS/granpix-rio.jpg"
            alt="Grand Prix Circuit"
            className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {c.specs.map((spec, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] border border-[#C6A75E]/20 rounded-2xl p-6 text-center hover:border-[#C6A75E]/50 transition-all duration-300"
            >
              <p className="font-orbitron text-2xl md:text-3xl font-bold text-[#C6A75E] mb-2">
                {spec.value}
              </p>
              <p className="font-inter text-sm text-gray-400">
                {spec.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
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
      </div>
    </section>
  );
}
