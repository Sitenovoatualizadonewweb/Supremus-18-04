import { useState } from 'react';
import { Hotel, Dices, Waves, Building, GraduationCap, Briefcase, Plane, Home, Wheat, Activity, Package, PlaneTakeoff, Landmark, Sun, Play, X, Droplets, ShoppingBag, Flag, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Infrastructure() {
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const infrastructureItems = [
    { icon: Hotel, titleKey: 'hotel' as const, metricKey: 'hotel' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/1_ttn99d.mp4', thumbnail: 'https://i.ibb.co/XMxGgjn/1-4.webp' },
    { icon: Dices, titleKey: 'casino' as const, metricKey: 'casino' as const, video: 'https://res.cloudinary.com/dxrwopt8t/video/upload/v1776564847/video_cassino_novo_iklifi.mp4', thumbnail: 'https://i.ibb.co/yn2KNqMS/2-4.webp' },
    { icon: Waves, titleKey: 'waterpark' as const, metricKey: 'waterpark' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775010778/parque_correto_oofq6u.mp4', thumbnail: 'https://i.ibb.co/DD3ymGSL/3-5.webp' },
    { icon: Building, titleKey: 'retail' as const, metricKey: 'retail' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/4_tleam5.mp4', thumbnail: 'https://i.ibb.co/d0P9ChN1/4-4.webp' },
    { icon: GraduationCap, titleKey: 'university' as const, metricKey: 'university' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/5_ntjiwf.mp4', thumbnail: 'https://i.ibb.co/DfHTgJ4T/5-3.webp' },
    { icon: Briefcase, titleKey: 'executive' as const, metricKey: 'executive' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/6_fg3p2b.mp4', thumbnail: 'https://i.ibb.co/pBVyTdKk/6-2.webp' },
    { icon: Plane, titleKey: 'airport' as const, metricKey: 'airport' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/7_mbmtkr.mp4', thumbnail: 'https://i.ibb.co/Lzy9jy1w/7-1.webp' },
    { icon: Home, titleKey: 'residential' as const, metricKey: 'residential' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590540/8_gixfrl.mp4', thumbnail: 'https://i.ibb.co/Sk26LYq/8-1.webp' },
    { icon: Wheat, titleKey: 'agro' as const, metricKey: 'agro' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005544/agroplant_risdmo.mp4', thumbnail: 'https://i.ibb.co/VpNf4FbD/9-1.webp' },
    { icon: Activity, titleKey: 'hospital' as const, metricKey: 'hospital' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/10_zavkgd.mp4', thumbnail: 'https://i.ibb.co/4RskcHLC/10-1.webp' },
    { icon: Package, titleKey: 'logistics' as const, metricKey: 'logistics' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590546/11_xzdqzi.mp4', thumbnail: 'https://i.ibb.co/qMj0Gbz3/11.webp' },
    { icon: PlaneTakeoff, titleKey: 'airline' as const, metricKey: 'airline' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590542/12_cxlqat.mp4', thumbnail: 'https://i.ibb.co/3YkrPPPj/12.webp' },
    { icon: Landmark, titleKey: 'bank' as const, metricKey: 'bank' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590543/13_hjigt1.mp4', thumbnail: 'https://i.ibb.co/HpLXtMmx/13.webp' },
    { icon: Sun, titleKey: 'solar' as const, metricKey: 'solar' as const, video: 'https://res.cloudinary.com/dytd8opzh/video/upload/v1772590544/14_g8mboe.mp4', thumbnail: 'https://i.ibb.co/MyM7W5rG/14.webp' },
    { icon: Droplets, titleKey: 'pool' as const, metricKey: 'pool' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775005545/pscina_olimpica_yob5ol.mp4', thumbnail: 'https://i.ibb.co/MD19SVC3/capa-psicina.png' },
    { icon: ShoppingBag, titleKey: 'shopping' as const, metricKey: 'shopping' as const, video: 'https://res.cloudinary.com/dxrwopt8t/video/upload/v1776564956/shopping_novo_rbbyfw.mp4', thumbnail: 'https://i.ibb.co/9mWcfQRt/capa-shopping.png' },
    { icon: Flag, titleKey: 'golf' as const, metricKey: 'golf' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775007409/campo_de_golfe_elglvz.mp4', thumbnail: 'https://i.ibb.co/wZDYqw84/capa-campo-de-golfe.png' },
    { icon: ShoppingBag, titleKey: 'luxury' as const, metricKey: 'luxury' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775693770/video_bilionarios_yejrj5.mp4', thumbnail: 'https://i.ibb.co/k2qvMK01/capa-bilionarips.png' },
    { icon: Zap, titleKey: 'tennis' as const, metricKey: 'tennis' as const, video: 'https://res.cloudinary.com/dxkcun8hj/video/upload/v1775694406/quadra_de_tenis_zrfx2u.mp4', thumbnail: 'https://i.ibb.co/Jw4vr3Bd/capa-quadra-de-tenis.png' },
  ];

  return (
    <section id="infraestrutura" className="py-16 md:py-20 bg-gradient-to-b from-[#0B0B0F] to-[#1C1C22]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">
            {t.infrastructure.title}
          </h2>
          <p className="font-inter text-xl text-gray-400 max-w-3xl mx-auto">
            {t.infrastructure.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infrastructureItems.map((item, index) => {
            return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20 hover:border-[#C6A75E] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.3)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C6A75E]/5 rounded-full blur-3xl group-hover:bg-[#C6A75E]/10 transition-all duration-300" />

              <div className="relative">
                <div className="mb-6 rounded-2xl overflow-hidden bg-[#0B0B0F] relative group/video">
                  {playingVideoIndex === index ? (
                    <>
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-48 object-cover"
                      >
                        <source src={item.video} type="video/mp4" />
                      </video>
                      <button
                        onClick={() => setPlayingVideoIndex(null)}
                        className="absolute top-2 right-2 bg-[#C6A75E] hover:bg-[#d4b76e] p-1.5 rounded-full transition-all duration-300"
                        aria-label="Close video"
                      >
                        <X size={16} className="text-[#0B0B0F]" />
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-48 relative cursor-pointer group/thumbnail" onClick={() => setPlayingVideoIndex(index)}>
                      <img
                        src={item.thumbnail}
                        alt={t.infrastructure.items[item.titleKey]}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover/thumbnail:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <button
                          className="bg-[#C6A75E]/80 hover:bg-[#C6A75E] p-3 rounded-full transition-all duration-300 transform hover:scale-110"
                          aria-label="Play video"
                        >
                          <Play size={20} className="text-[#0B0B0F] fill-[#0B0B0F]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-[#C6A75E]/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C6A75E]/20 transition-all duration-300">
                  <item.icon className="text-[#C6A75E]" size={28} />
                </div>

                <h3 className="font-space text-lg font-semibold text-white mb-2">
                  {t.infrastructure.items[item.titleKey]}
                </h3>

                <p className="font-orbitron text-2xl font-bold text-[#C6A75E]">
                  {t.infrastructure.metrics[item.metricKey]}
                </p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
