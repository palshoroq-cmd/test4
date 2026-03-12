import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK } from '../constants';
import { WhatsAppIcon, PhoneIcon } from './Icons';
import Reveal from './Reveal';

const CTA: React.FC = () => {
  const { t } = useLanguage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="cta" className="py-24 relative overflow-hidden text-center" style={{ background: 'linear-gradient(160deg, #163D66 0%, #2968A8 40%, #3B7DC4 100%)' }}>
      {/* Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] -top-[250px] -left-[200px] rounded-full bg-white opacity-[0.05]" />
        <div className="absolute w-[400px] h-[400px] -bottom-[150px] -right-[100px] rounded-full bg-white opacity-[0.05]" />
        <div className="absolute w-[200px] h-[200px] top-1/2 left-[40%] rounded-full bg-white opacity-[0.03]" />
      </div>

      <Reveal className="relative z-[2] max-w-[720px] mx-auto px-6">
        <div className="w-[72px] h-[72px] mx-auto mb-7 bg-white/[0.12] rounded-full flex items-center justify-center text-white border-2 border-white/20">
          <PhoneIcon />
        </div>
        <h2 className="text-[clamp(1.5rem,3.5vw,2.2rem)] font-extrabold text-white mb-4 leading-[1.3]">
          {t('Looking for a Trusted Medicines & Medical Equipment Partner?', 'هل تبحث عن شريك موثوق في الأدوية والمعدات الطبية؟')}
        </h2>
        <p className="text-[1.05rem] text-white/85 mb-10 leading-[1.85]">
          {t(
            'Contact Noor Alshifa Alarabi today to learn more about our products and services and how we can support your healthcare needs.',
            'تواصل مع نور الشفاء العربي اليوم لمعرفة المزيد عن منتجاتنا وخدماتنا وكيف يمكننا دعم احتياجاتكم الصحية.'
          )}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            onClick={handleClick}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.95rem] font-semibold rounded-full bg-white text-[#2968A8] shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:bg-[#E6F0FA] hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
          >
            {t('Contact Us', 'اتصل بنا')}
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-[0.95rem] font-semibold rounded-full bg-white/15 text-white border-2 border-white/40 transition-all duration-300 hover:bg-[#25D366] hover:border-[#25D366] hover:-translate-y-[3px]"
            style={{ backdropFilter: 'blur(4px)' }}
          >
            <WhatsAppIcon />
            <span>{t('Chat on WhatsApp', 'تواصل عبر واتساب')}</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
};

export default CTA;
