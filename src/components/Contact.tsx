import { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getWhatsAppLink = (phone: string) => {
    const messages = {
      pt: 'Olá, gostaria de saber mais sobre o SUPREMUSPORTS AAA+',
      en: 'Hello, I would like to know more about SUPREMUSPORTS AAA+'
    };

    return `https://wa.me/${phone}?text=${encodeURIComponent(messages[language])}`;
  };

  return (
    <section id="contato" className="py-24 md:py-32 bg-gradient-to-b from-[#0B0B0F] to-[#1C1C22]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-6 tracking-wide">
            {t.contact.title}
          </h2>
          <p className="font-inter text-xl text-gray-400 max-w-3xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h3 className="font-orbitron text-2xl font-bold text-white mb-6">
                {t.contact.leadership}
              </h3>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20">
                  <h4 className="font-space text-xl font-semibold text-[#C6A75E] mb-2">
                    Amauri Tomaz
                  </h4>
                  <p className="font-inter text-gray-400 mb-6">
                    {t.contact.ceo}
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="bg-[#C6A75E]/10 w-12 h-12 rounded-xl flex items-center justify-center">
                        <Phone className="text-[#C6A75E]" size={20} />
                      </div>
                      <div>
                        <p className="font-inter text-sm text-gray-500">{t.contact.phone}</p>
                        <a
                          href={getWhatsAppLink('5581986891496')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-inter text-white hover:text-[#C6A75E] transition-colors"
                        >
                          +55 81 98689 1496
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="bg-[#C6A75E]/10 w-12 h-12 rounded-xl flex items-center justify-center">
                        <Mail className="text-[#C6A75E]" size={20} />
                      </div>
                      <div>
                        <p className="font-inter text-sm text-gray-500">{t.contact.mainEmail}</p>
                        <p className="font-inter text-white">amauri@supremusports.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20">
                  <h4 className="font-space text-xl font-semibold text-[#C6A75E] mb-2">
                    Lúcia Renata
                  </h4>
                  <p className="font-inter text-gray-400 mb-6">
                    {t.contact.cofounder}
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="bg-[#C6A75E]/10 w-12 h-12 rounded-xl flex items-center justify-center">
                      <Phone className="text-[#C6A75E]" size={20} />
                    </div>
                    <div>
                      <p className="font-inter text-sm text-gray-500">{t.contact.phone}</p>
                      <a
                        href={getWhatsAppLink('5573999346507')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-inter text-white hover:text-[#C6A75E] transition-colors"
                      >
                        +55 73 99934 6507
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20">
                  <h4 className="font-space text-xl font-semibold text-[#C6A75E] mb-2">
                    Jorge Cortez
                  </h4>
                  <p className="font-inter text-gray-400 mb-6">
                    {t.contact.cofounder}
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="bg-[#C6A75E]/10 w-12 h-12 rounded-xl flex items-center justify-center">
                      <Phone className="text-[#C6A75E]" size={20} />
                    </div>
                    <div>
                      <p className="font-inter text-sm text-gray-500">{t.contact.phone}</p>
                      <a
                        href={getWhatsAppLink('5571999028467')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-inter text-white hover:text-[#C6A75E] transition-colors"
                      >
                        +55 71 99902 8467
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1C1C22] to-[#0B0B0F] p-8 rounded-3xl border border-[#C6A75E]/20">
              <h4 className="font-space text-lg font-semibold text-white mb-4">
                {t.contact.institutional}
              </h4>
              <div className="space-y-3">
                <p className="font-inter text-gray-400">
                  investidores@supremusports.com
                </p>
                <p className="font-inter text-gray-400">
                  parcerias@supremusports.com
                </p>
                <p className="font-inter text-gray-400">
                  imprensa@supremusports.com
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-2xl">
            <h3 className="font-orbitron text-2xl font-bold text-[#0B0B0F] mb-8">
              {t.contact.sendProposal}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-inter text-sm font-medium text-gray-700 mb-2">
                  {t.contact.fullName}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-gray-300 focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 outline-none transition-all font-inter"
                  placeholder={t.contact.namePlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="company" className="block font-inter text-sm font-medium text-gray-700 mb-2">
                  {t.contact.company}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-gray-300 focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 outline-none transition-all font-inter"
                  placeholder={t.contact.companyPlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-inter text-sm font-medium text-gray-700 mb-2">
                  {t.contact.corporateEmail}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-gray-300 focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 outline-none transition-all font-inter"
                  placeholder={t.contact.emailPlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-inter text-sm font-medium text-gray-700 mb-2">
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-5 py-4 rounded-2xl border border-gray-300 focus:border-[#C6A75E] focus:ring-2 focus:ring-[#C6A75E]/20 outline-none transition-all font-inter resize-none"
                  placeholder={t.contact.messagePlaceholder}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C6A75E] text-[#0B0B0F] px-8 py-5 rounded-full font-inter font-semibold text-lg hover:bg-[#d4b76e] transition-all duration-300 hover:shadow-[0_0_40px_rgba(198,167,94,0.5)] hover:scale-105 flex items-center justify-center space-x-3"
              >
                <span>{t.contact.sendBtn}</span>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center border-t border-[#C6A75E]/20 pt-12">
        <p className="font-inter text-gray-500">
          {t.contact.footer}
        </p>
      </div>
    </section>
  );
}
