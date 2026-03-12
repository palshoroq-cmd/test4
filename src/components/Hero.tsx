import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK } from '../constants';
import { WhatsAppIcon } from './Icons';
import Logo from './Logo';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20" style={{ background: 'linear-gradient(160deg, #163D66 0%, #2968A8 40%, #3B7DC4 100%)' }}>
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          'w-2 h-2 top-[20%] left-[10%] animate-[particleFloat_7s_ease-in-out_infinite]',
          'w-3 h-3 top-[60%] left-[80%] animate-[particleFloat_9s_ease-in-out_infinite_1s]',
          'w-1.5 h-1.5 top-[40%] left-[30%] animate-[particleFloat_6s_ease-in-out_infinite_2s]',
          'w-2.5 h-2.5 top-[70%] left-[60%] animate-[particleFloat_8s_ease-in-out_infinite_3s]',
          'w-3.5 h-3.5 top-[15%] left-[70%] animate-[particleFloat_10s_ease-in-out_infinite_1.5s]',
          'w-[7px] h-[7px] top-[80%] left-[20%] animate-[particleFloat_7.5s_ease-in-out_infinite_4s]',
        ].map((cls, i) => (
          <div key={i} className={`absolute rounded-full bg-white/[0.08] ${cls}`} />
        ))}
      </div>

      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[700px] h-[700px] -top-[250px] -right-[200px] rounded-full bg-white opacity-[0.06]" />
        <div className="absolute w-[500px] h-[500px] -bottom-[150px] -left-[150px] rounded-full bg-white opacity-[0.06]" />
        <div className="absolute w-[250px] h-[250px] top-[35%] left-[55%] rounded-full bg-white opacity-[0.04]" />
      </div>

      <div className="relative z-[2] max-w-[1200px] mx-auto px-6 text-center py-20 pb-[140px]">
        <div className="max-w-[800px] mx-auto">
          {/* Logo — uses centralized Logo component */}
          <div className="mx-auto mb-9 animate-[logoFloat_5s_ease-in-out_infinite]" style={{ filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.2))', width: 120, height: 120 }}>
            <Logo size={120} variant="hero" />
          </div>

          <h1 className="text-[clamp(1.8rem,4.5vw,3.2rem)] font-extrabold text-white mb-5 leading-[1.2] tracking-tight" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            {t('Trusted Medicines & Medical Equipment Solutions', 'حلول موثوقة في الأدوية والمعدات الطبية')}
          </h1>

          <p className="text-[clamp(1rem,2vw,1.15rem)] text-white/85 mb-10 leading-[1.85] max-w-[650px] mx-auto">
            {t(
              'Noor Alshifa Alarabi provides reliable medicines and medical equipment with a strong commitment to quality, professionalism, and healthcare excellence.',
              'تقدم شركة نور الشفاء العربي الأدوية والمعدات الطبية الموثوقة مع التزام قوي بالجودة والاحترافية والتميز في قطاع الرعاية الصحية.'
            )}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#products"
              onClick={(e) => handleClick(e, '#products')}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.95rem] font-semibold rounded-full bg-white text-[#2968A8] border-2 border-white/30 shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:bg-[#E6F0FA] hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)] relative overflow-hidden group"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
              <span>{t('Our Products', 'منتجاتنا')}</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.95rem] font-semibold rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.35)] transition-all duration-300 hover:bg-[#1DA851] hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(37,211,102,0.45)] relative overflow-hidden"
            >
              <WhatsAppIcon />
              <span>{t('Chat on WhatsApp', 'تواصل عبر واتساب')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-[-2px] left-0 right-0 leading-[0]">
        <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="w-full h-[100px]">
          <path d="M0,80 C240,140 480,20 720,80 C960,140 1200,40 1440,80 L1440,140 L0,140 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
