import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const toggleLanguage = (lang: 'pt' | 'en') => {
    setLanguage(lang);
    setShowLanguageMenu(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0F] shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 md:space-x-3">
            <img
              src="https://i.ibb.co/tPnbh0Qc/Chat-GPT-Image-3-de-mar-de-2026-19-13-13.png"
              alt="SUPREMUSPORTS"
              className="h-8 md:h-10 w-auto"
            />
            <span className="text-white font-orbitron text-sm md:text-xl font-bold tracking-wider">
              SUPREMUSPORTS
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              {t.navbar.home}
            </button>
            <button
              onClick={() => scrollToSection('ecossistema')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              {t.navbar.ecosystem}
            </button>
            <button
              onClick={() => scrollToSection('infraestrutura')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              {t.navbar.infrastructure}
            </button>
            <button
              onClick={() => scrollToSection('investimento')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              {t.navbar.investment}
            </button>
            <button
              onClick={() => scrollToSection('impacto')}
              className="text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
            >
              {t.navbar.impact}
            </button>

            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center space-x-2 text-white hover:text-[#C6A75E] transition-colors font-inter font-medium"
              >
                <Globe size={20} />
                <span className="uppercase">{language}</span>
              </button>

              {showLanguageMenu && (
                <div className="absolute top-full right-0 mt-2 bg-[#0B0B0F] border border-[#C6A75E]/20 rounded-xl shadow-xl overflow-hidden min-w-[120px]">
                  <button
                    onClick={() => toggleLanguage('pt')}
                    className={`block w-full text-left px-4 py-3 font-inter transition-colors ${
                      language === 'pt'
                        ? 'bg-[#C6A75E]/20 text-[#C6A75E]'
                        : 'text-white hover:bg-[#C6A75E]/10 hover:text-[#C6A75E]'
                    }`}
                  >
                    PT
                  </button>
                  <button
                    onClick={() => toggleLanguage('en')}
                    className={`block w-full text-left px-4 py-3 font-inter transition-colors ${
                      language === 'en'
                        ? 'bg-[#C6A75E]/20 text-[#C6A75E]'
                        : 'text-white hover:bg-[#C6A75E]/10 hover:text-[#C6A75E]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection('contato')}
              className="bg-[#C6A75E] text-[#0B0B0F] px-6 py-2.5 rounded-full font-inter font-semibold hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_20px_rgba(198,167,94,0.4)]"
            >
              {t.navbar.contact}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center space-x-1 text-white hover:text-[#C6A75E] transition-colors"
              >
                <Globe size={20} />
                <span className="uppercase font-inter text-sm font-medium">{language}</span>
              </button>

              {showLanguageMenu && (
                <div className="absolute top-full right-0 mt-2 bg-[#0B0B0F] border border-[#C6A75E]/20 rounded-xl shadow-xl overflow-hidden min-w-[100px]">
                  <button
                    onClick={() => toggleLanguage('pt')}
                    className={`block w-full text-left px-4 py-2 font-inter text-sm transition-colors ${
                      language === 'pt'
                        ? 'bg-[#C6A75E]/20 text-[#C6A75E]'
                        : 'text-white hover:bg-[#C6A75E]/10 hover:text-[#C6A75E]'
                    }`}
                  >
                    PT
                  </button>
                  <button
                    onClick={() => toggleLanguage('en')}
                    className={`block w-full text-left px-4 py-2 font-inter text-sm transition-colors ${
                      language === 'en'
                        ? 'bg-[#C6A75E]/20 text-[#C6A75E]'
                        : 'text-white hover:bg-[#C6A75E]/10 hover:text-[#C6A75E]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0B0B0F] border-t border-[#1C1C22]">
          <div className="px-6 py-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              {t.navbar.home}
            </button>
            <button
              onClick={() => scrollToSection('ecossistema')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              {t.navbar.ecosystem}
            </button>
            <button
              onClick={() => scrollToSection('infraestrutura')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              {t.navbar.infrastructure}
            </button>
            <button
              onClick={() => scrollToSection('investimento')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              {t.navbar.investment}
            </button>
            <button
              onClick={() => scrollToSection('impacto')}
              className="block w-full text-left text-white hover:text-[#C6A75E] transition-colors font-inter font-medium py-2"
            >
              {t.navbar.impact}
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="block w-full bg-[#C6A75E] text-[#0B0B0F] px-6 py-3 rounded-full font-inter font-semibold hover:bg-[#d4b76e] transition-all duration-300 text-center"
            >
              {t.navbar.contact}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
