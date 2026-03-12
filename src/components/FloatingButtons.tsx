import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK } from '../constants';
import { WhatsAppIcon, ChevronUpIcon } from './Icons';

const FloatingButtons: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBack(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-7 ${isRtl ? 'left-7' : 'right-7'} w-[62px] h-[62px] bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_6px_28px_rgba(37,211,102,0.4)] z-[999] transition-all duration-300 hover:scale-[1.12] hover:shadow-[0_8px_36px_rgba(37,211,102,0.5)] animate-[waPulse_2.5s_ease-in-out_infinite] group max-md:w-14 max-md:h-14 max-md:bottom-5 ${isRtl ? 'max-md:left-5' : 'max-md:right-5'}`}
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-[30px] h-[30px]" />
        <span className={`absolute ${isRtl ? 'left-[76px]' : 'right-[76px]'} bg-[#1A2B3D] text-white px-4 py-2 rounded-[10px] text-[0.82rem] font-semibold whitespace-nowrap opacity-0 pointer-events-none transition-all duration-300 shadow-[0_4px_24px_rgba(25,70,130,0.08)] group-hover:opacity-100 hidden md:block`}>
          {t('Chat with us', 'تواصل معنا')}
          <span className={`absolute top-1/2 -translate-y-1/2 border-[6px] border-transparent ${isRtl ? '-left-[6px] border-r-[#1A2B3D]' : '-right-[6px] border-l-[#1A2B3D]'}`} />
        </span>
      </a>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed ${isRtl ? 'left-8 max-md:left-[22px]' : 'right-8 max-md:right-[22px]'} bottom-[104px] max-md:bottom-[88px] w-11 h-11 max-md:w-10 max-md:h-10 bg-[#2968A8] text-white rounded-full flex items-center justify-center shadow-[0_4px_24px_rgba(25,70,130,0.08)] z-[998] transition-all duration-300 hover:bg-[#1D4F82] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(41,104,168,0.3)] ${
          showBack ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-5'
        }`}
        aria-label="Back to top"
      >
        <ChevronUpIcon />
      </button>
    </>
  );
};

export default FloatingButtons;
