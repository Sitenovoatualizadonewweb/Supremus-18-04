import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { t, language } = useLanguage();

  const getWhatsAppLink = (type: 'institutional' | 'investors') => {
    const messages = {
      institutional: {
        pt: 'Olá, gostaria de receber a apresentação institucional do SUPREMUSPORTS AAA+',
        en: 'Hello, I would like to receive the institutional presentation of SUPREMUSPORTS AAA+'
      },
      investors: {
        pt: 'Olá, sou investidor e gostaria de conhecer as oportunidades no SUPREMUSPORTS AAA+',
        en: 'Hello, I am an investor and would like to learn about the opportunities at SUPREMUSPORTS AAA+'
      }
    };

    return `https://wa.me/5581986891496?text=${encodeURIComponent(messages[type][language])}`;
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source
          src="https://res.cloudinary.com/dwd8ckcow/video/upload/v1772577208/Camera_moving_forward_drone_dd552d0ed9_p6hall.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center pt-32 md:pt-0">
        <h1 className="font-orbitron text-3xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 tracking-wide leading-tight">
          {t.hero.title}
        </h1>
        <p className="font-space text-lg md:text-3xl lg:text-4xl text-white mb-2 md:mb-4 max-w-4xl leading-relaxed">
          {t.hero.subtitle1}
        </p>
        <p className="font-space text-lg md:text-3xl lg:text-4xl text-white mb-8 md:mb-12 max-w-4xl leading-relaxed">
          {t.hero.subtitle2}
        </p>
        <p className="font-inter text-base md:text-xl text-gray-300 mb-8 md:mb-16 max-w-2xl">
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mb-32 md:mb-0">
          <a
            href={getWhatsAppLink('institutional')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C6A75E] text-[#0B0B0F] px-10 py-4 rounded-full font-inter font-semibold text-lg hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,167,94,0.5)] hover:scale-105 text-center"
          >
            {t.hero.institutionalBtn}
          </a>
          <a
            href={getWhatsAppLink('investors')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-[#C6A75E] text-white px-10 py-4 rounded-full font-inter font-semibold text-lg hover:bg-[#C6A75E]/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,167,94,0.3)] hover:scale-105 text-center"
          >
            {t.hero.investorsBtn}
          </a>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
