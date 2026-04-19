import { Server, Cpu, Shield, Zap, Globe, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function DataCenter() {
  const { language } = useLanguage();

  const content = {
    pt: {
      tag: 'Tecnologia de Ponta',
      title: 'Data Center Principado de Cascavel',
      location: 'Fortaleza, Brasil',
      subtitle: 'Infraestrutura digital de classe mundial que sustenta o ecossistema tecnológico do SUPREMUSPORTS, posicionando o Brasil como hub estratégico de dados para a América Latina.',
      features: [
        {
          icon: Cpu,
          title: 'Capacidade de Processamento',
          description: 'Infraestrutura de alta performance com servidores de última geração para suportar operações globais em tempo real.',
        },
        {
          icon: Shield,
          title: 'Segurança Tier IV',
          description: 'Certificação de nível máximo com redundância total, disponibilidade de 99,999% e proteção física e lógica de padrão militar.',
        },
        {
          icon: Globe,
          title: 'Conectividade Global',
          description: 'Conexão direta com os principais pontos de troca de internet (IXPs) e links internacionais de ultra-baixa latência.',
        },
        {
          icon: Zap,
          title: 'Energia Verde',
          description: 'Operação 100% alimentada por fontes renováveis integradas ao ecossistema de energia solar do SUPREMUSPORTS.',
        },
        {
          icon: Lock,
          title: 'Compliance & Governança',
          description: 'Conformidade com LGPD, ISO 27001 e padrões internacionais de proteção de dados e privacidade corporativa.',
        },
        {
          icon: Server,
          title: 'Edge Computing',
          description: 'Infraestrutura distribuída para processamento local de dados, reduzindo latência e otimizando a experiência do usuário global.',
        },
      ],
      stats: [
        { value: '99,999%', label: 'Uptime Garantido' },
        { value: 'Tier IV', label: 'Certificação' },
        { value: '100%', label: 'Energia Renovável' },
        { value: 'Fortaleza', label: 'Localização Estratégica' },
      ],
      quoteText: '"Um datacenter não é apenas infraestrutura digital. É ',
      quoteHighlight: 'a espinha dorsal do ecossistema do futuro.',
    },
    en: {
      tag: 'Cutting-Edge Technology',
      title: 'Data Center Principado de Cascavel',
      location: 'Fortaleza, Brazil',
      subtitle: 'World-class digital infrastructure that sustains the SUPREMUSPORTS technology ecosystem, positioning Brazil as a strategic data hub for Latin America.',
      features: [
        {
          icon: Cpu,
          title: 'Processing Capacity',
          description: 'High-performance infrastructure with next-generation servers to support global real-time operations.',
        },
        {
          icon: Shield,
          title: 'Tier IV Security',
          description: 'Maximum level certification with full redundancy, 99.999% availability and military-grade physical and logical protection.',
        },
        {
          icon: Globe,
          title: 'Global Connectivity',
          description: 'Direct connection to major internet exchange points (IXPs) and ultra-low latency international links.',
        },
        {
          icon: Zap,
          title: 'Green Energy',
          description: '100% operation powered by renewable sources integrated into the SUPREMUSPORTS solar energy ecosystem.',
        },
        {
          icon: Lock,
          title: 'Compliance & Governance',
          description: 'Compliance with LGPD, ISO 27001 and international standards for data protection and corporate privacy.',
        },
        {
          icon: Server,
          title: 'Edge Computing',
          description: 'Distributed infrastructure for local data processing, reducing latency and optimizing global user experience.',
        },
      ],
      stats: [
        { value: '99.999%', label: 'Guaranteed Uptime' },
        { value: 'Tier IV', label: 'Certification' },
        { value: '100%', label: 'Renewable Energy' },
        { value: 'Fortaleza', label: 'Strategic Location' },
      ],
      quoteText: '"A datacenter is not just digital infrastructure. It is ',
      quoteHighlight: 'the backbone of the ecosystem of the future.',
    },
  };

  const c = content[language];

  return (
    <section id="datacenter" className="py-16 md:py-24 bg-[#0B0B0F]">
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
          <p className="font-inter text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {c.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative rounded-3xl overflow-hidden group">
            <img
              src="https://i.ibb.co/Ds2VNh4/data-center.jpg"
              alt="Data Center Principado de Cascavel"
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="font-inter text-sm text-white font-medium">
                  {language === 'pt' ? 'Operacional' : 'Operational'}
                </span>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden group">
            <img
              src="https://i.ibb.co/3YGGRt5Z/data-center-2.jpg"
              alt="Data Center Infrastructure"
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#C6A75E] rounded-full animate-pulse" />
                <span className="font-inter text-sm text-white font-medium">
                  {language === 'pt' ? 'Infraestrutura AAA+' : 'AAA+ Infrastructure'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {c.stats.filter((_, index) => index !== 0).map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] border border-[#C6A75E]/20 rounded-2xl p-6 text-center hover:border-[#C6A75E]/50 transition-all duration-300"
            >
              <p className="font-orbitron text-2xl md:text-3xl font-bold text-[#C6A75E] mb-2">
                {stat.value}
              </p>
              <p className="font-inter text-sm text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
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

        <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-12 rounded-3xl border border-[#C6A75E]/20 text-center">
          <p className="font-inter text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            {c.quoteText}
            <span className="text-[#C6A75E] font-semibold">{c.quoteHighlight}</span>"
          </p>
        </div>
      </div>
    </section>
  );
}
