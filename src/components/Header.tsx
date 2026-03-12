import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK } from '../constants';
import { WhatsAppIcon, GlobeIcon } from './Icons';
import Logo from './Logo';

const Header: React.FC = () => {
  const { t, toggleLang, lang, isRtl } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768 && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const navLinks = [
    { href: '#hero', en: 'Home', ar: 'الرئيسية' },
    { href: '#about', en: 'About Us', ar: 'من نحن' },
    { href: '#products', en: 'Products', ar: 'المنتجات' },
    { href: '#why-us', en: 'Why Choose Us', ar: 'لماذا نحن' },
    { href: '#contact', en: 'Contact', ar: 'اتصل بنا' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const headerH = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 border-b ${
        scrolled
          ? 'h-[68px] bg-white/[0.98] shadow-[0_4px_30px_rgba(41,104,168,0.1)] border-[rgba(41,104,168,0.06)]'
          : 'h-20 bg-white/95 border-[rgba(41,104,168,0.06)]'
      }`}
      style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-full gap-5">
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className={`flex items-center gap-3 z-10 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Logo
            size={scrolled ? 42 : 50}
            variant="header"
            className="transition-all duration-300"
          />
          <div className={`flex flex-col ${isRtl ? 'text-right' : ''}`}>
            <span className="text-[1.05rem] font-bold text-[#2968A8] leading-tight tracking-tight">
              {t('Noor Alshifa Alarabi', 'نور الشفاء العربي')}
            </span>
            <span className="text-[0.72rem] text-slate-500 font-medium tracking-wide hidden md:block">
              {t('Medicines & Medical Equipment', 'الأدوية والمعدات الطبية')}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className={`hidden md:flex ${isRtl ? 'flex-row-reverse' : ''}`}>
          <ul className={`flex items-center gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 rounded-full transition-all duration-300 hover:text-[#2968A8] hover:bg-[#E6F0FA] relative"
                >
                  {t(link.en, link.ar)}
                </a>
              </li>
            ))}
            <li>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#25D366] rounded-full transition-all duration-300 hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-[0_4px_16px_rgba(37,211,102,0.3)]"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
                <span>{t('Contact on WhatsApp', 'تواصل عبر واتساب')}</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 z-10 shrink-0">
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#E6F0FA] text-[#2968A8] font-semibold text-[0.85rem] rounded-full transition-all duration-300 border-2 border-transparent hover:bg-[#2968A8] hover:text-white hover:shadow-[0_4px_16px_rgba(41,104,168,0.25)]"
            aria-label="Toggle Language"
          >
            <GlobeIcon />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex w-11 h-11 items-center justify-center rounded-[10px] transition-colors hover:bg-[#E6F0FA]"
            aria-label="Toggle Menu"
          >
            <div className="flex flex-col gap-[5px] w-[22px]">
              <span className={`block h-[2.5px] bg-[#1A2B3D] rounded transition-all duration-300 origin-center ${menuOpen ? 'translate-y-[7.5px] rotate-45' : ''}`} />
              <span className={`block h-[2.5px] bg-[#1A2B3D] rounded transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-[2.5px] bg-[#1A2B3D] rounded transition-all duration-300 origin-center ${menuOpen ? '-translate-y-[7.5px] -rotate-45' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Nav */}
        <nav
          className={`md:hidden fixed inset-0 bg-white/[0.98] flex items-center justify-center z-5 transition-all duration-500 ${
            menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
          style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
        >
          <ul className="flex flex-col gap-1.5 text-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-7 py-3.5 text-lg font-medium text-slate-700 rounded-full transition-all hover:text-[#2968A8] hover:bg-[#E6F0FA]"
                >
                  {t(link.en, link.ar)}
                </a>
              </li>
            ))}
            <li>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-lg font-semibold text-white bg-[#25D366] rounded-full transition-all hover:bg-[#1DA851]"
                onClick={() => setMenuOpen(false)}
              >
                <WhatsAppIcon />
                <span>{t('Contact on WhatsApp', 'تواصل عبر واتساب')}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
