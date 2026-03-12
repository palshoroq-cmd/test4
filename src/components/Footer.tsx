import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK, EMAIL, EMAIL_LINK } from '../constants';
import { WhatsAppIcon, MapPinIcon, PhoneIcon, EmailIcon } from './Icons';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const navLinks = [
    { href: '#hero', en: 'Home', ar: 'الرئيسية' },
    { href: '#about', en: 'About Us', ar: 'من نحن' },
    { href: '#products', en: 'Products', ar: 'المنتجات' },
    { href: '#why-us', en: 'Why Choose Us', ar: 'لماذا نحن' },
    { href: '#contact', en: 'Contact', ar: 'اتصل بنا' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A2B3D] text-white/65 relative pt-10">
      {/* Wave */}
      <div className="absolute -top-px left-0 right-0 leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[70px]">
          <path d="M0,40 C360,100 720,0 1080,60 C1260,80 1380,50 1440,40 L1440,0 L0,0 Z" fill="#ffffff" />
        </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-12 pt-[70px] pb-11">
          {/* Brand */}
          <div>
            {/* Logo — uses centralized Logo component */}
            <div className="mb-4">
              <Logo size={60} variant="footer" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {t('Noor Alshifa Alarabi', 'نور الشفاء العربي')}
            </h3>
            <p className="text-[0.88rem] leading-[1.75] mb-5">
              {t(
                'Trusted medicines and medical equipment solutions with quality, care, and professionalism.',
                'حلول موثوقة في الأدوية والمعدات الطبية مع الجودة والاهتمام والاحترافية.'
              )}
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white rounded-full text-[0.85rem] font-semibold transition-all duration-300 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(37,211,102,0.3)]"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>{t('Chat on WhatsApp', 'تواصل عبر واتساب')}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[0.95rem] font-bold text-white mb-5 pb-3 relative">
              {t('Quick Links', 'روابط سريعة')}
              <span className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-[30px] h-[3px] bg-[#4A8ACF] rounded`} />
            </h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="mb-2.5">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-[0.88rem] transition-all duration-300 hover:text-white hover:ps-1 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A8ACF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {t(link.en, link.ar)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[0.95rem] font-bold text-white mb-5 pb-3 relative">
              {t('Contact Info', 'معلومات التواصل')}
              <span className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-[30px] h-[3px] bg-[#4A8ACF] rounded`} />
            </h4>
            <ul>
              <li className={`flex items-center gap-3 mb-3.5 text-[0.88rem] ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <MapPinIcon className="w-[18px] h-[18px] text-[#4A8ACF] shrink-0" />
                <span>{t('Libya - Misrata - Al-Zarouq', 'ليبيا - مصراتة - الزروق')}</span>
              </li>
              <li className={`flex items-center gap-3 mb-3.5 text-[0.88rem] ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <PhoneIcon className="w-[18px] h-[18px] text-[#4A8ACF] shrink-0" />
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  +218 91 861 5094
                </a>
              </li>
              <li className={`flex items-center gap-3 mb-3.5 text-[0.88rem] ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <EmailIcon className="w-[18px] h-[18px] text-[#4A8ACF] shrink-0" />
                <a href={EMAIL_LINK} className="transition-colors hover:text-white break-all">
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.08] py-5 text-center text-[0.82rem]">
          <p>
            &copy; {new Date().getFullYear()} {t('Noor Alshifa Alarabi', 'نور الشفاء العربي')}. {t('All rights reserved.', 'جميع الحقوق محفوظة.')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
