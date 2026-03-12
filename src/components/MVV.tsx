import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { InfoIcon, EyeIcon, HeartIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const MVV: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const values = [
    { en: 'Quality', ar: 'الجودة', descEn: ' — We maintain high standards in every product and service.', descAr: ' — نلتزم بمعايير عالية في كل منتج وخدمة.' },
    { en: 'Trust', ar: 'الثقة', descEn: ' — We build confidence through reliability and integrity.', descAr: ' — نبني الثقة من خلال الموثوقية والنزاهة.' },
    { en: 'Care', ar: 'الاهتمام', descEn: ' — We value people, service, and long-term relationships.', descAr: ' — نقدر الناس والخدمة والعلاقات طويلة المدى.' },
    { en: 'Professionalism', ar: 'الاحترافية', descEn: ' — We work with responsibility, clarity, and excellence.', descAr: ' — نعمل بمسؤولية ووضوح وتميز.' },
  ];

  return (
    <section id="mvv" className="py-24 bg-[#F7FAFD]">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          badge={t('Our Foundation', 'أساسنا')}
          title={t('Mission, Vision & Values', 'الرسالة والرؤية والقيم')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[600px] md:max-w-none mx-auto">
          {/* Mission */}
          <Reveal>
            <div className="bg-white rounded-[20px] p-11 px-8 text-center shadow-[0_2px_16px_rgba(25,70,130,0.06)] border border-[rgba(41,104,168,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(25,70,130,0.14)] relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
              <div className="mb-5">
                <div className="w-[70px] h-[70px] mx-auto bg-[#E6F0FA] rounded-full flex items-center justify-center text-[#2968A8] transition-all duration-300 group-hover:bg-[#2968A8] group-hover:text-white group-hover:scale-[1.08] group-hover:rotate-[5deg] group-hover:shadow-[0_8px_24px_rgba(41,104,168,0.3)]">
                  <InfoIcon />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1A2B3D] mb-3.5">{t('Our Mission', 'رسالتنا')}</h3>
              <p className="text-[0.93rem] text-slate-500 leading-[1.75]">
                {t(
                  'To provide dependable medicines and medical equipment that meet high standards of quality, safety, and professional healthcare service.',
                  'تقديم الأدوية والمعدات الطبية الموثوقة التي تلبي أعلى معايير الجودة والسلامة والخدمة الصحية الاحترافية.'
                )}
              </p>
            </div>
          </Reveal>

          {/* Vision */}
          <Reveal delay={80}>
            <div className="bg-white rounded-[20px] p-11 px-8 text-center shadow-[0_2px_16px_rgba(25,70,130,0.06)] border border-[rgba(41,104,168,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(25,70,130,0.14)] relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
              <div className="mb-5">
                <div className="w-[70px] h-[70px] mx-auto bg-[#E6F0FA] rounded-full flex items-center justify-center text-[#2968A8] transition-all duration-300 group-hover:bg-[#2968A8] group-hover:text-white group-hover:scale-[1.08] group-hover:rotate-[5deg] group-hover:shadow-[0_8px_24px_rgba(41,104,168,0.3)]">
                  <EyeIcon />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1A2B3D] mb-3.5">{t('Our Vision', 'رؤيتنا')}</h3>
              <p className="text-[0.93rem] text-slate-500 leading-[1.75]">
                {t(
                  'To become a recognized and respected name in the field of medicines and medical equipment by delivering trusted solutions and building long-term partnerships.',
                  'أن نصبح اسماً معروفاً وموثوقاً في مجال الأدوية والمعدات الطبية من خلال تقديم حلول فعالة وبناء شراكات طويلة الأمد.'
                )}
              </p>
            </div>
          </Reveal>

          {/* Values */}
          <Reveal delay={160}>
            <div className="bg-white rounded-[20px] p-11 px-8 text-center shadow-[0_2px_16px_rgba(25,70,130,0.06)] border border-[rgba(41,104,168,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(25,70,130,0.14)] relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
              <div className="mb-5">
                <div className="w-[70px] h-[70px] mx-auto bg-[#E6F0FA] rounded-full flex items-center justify-center text-[#2968A8] transition-all duration-300 group-hover:bg-[#2968A8] group-hover:text-white group-hover:scale-[1.08] group-hover:rotate-[5deg] group-hover:shadow-[0_8px_24px_rgba(41,104,168,0.3)]">
                  <HeartIcon />
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1A2B3D] mb-3.5">{t('Our Values', 'قيمنا')}</h3>
              <ul className="text-start">
                {values.map((v, i) => (
                  <li key={i} className={`flex items-start gap-3 py-2.5 text-[0.9rem] text-slate-700 leading-relaxed ${i < values.length - 1 ? 'border-b border-[#EBF1F7]' : ''} ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                    <span className="w-2 h-2 rounded-full bg-[#2968A8] shrink-0 mt-2" />
                    <div>
                      <strong className="text-[#2968A8]">{t(v.en, v.ar)}</strong>
                      <span>{t(v.descEn, v.descAr)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MVV;
