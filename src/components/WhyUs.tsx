import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const WhyUs: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const items = [
    {
      num: '01',
      title: t('Trusted Service', 'خدمة موثوقة'),
      text: t('We prioritize reliability, consistency, and professionalism in every client relationship.', 'نعطي الأولوية للموثوقية والاستمرارية والاحترافية في كل علاقة مع العملاء.'),
    },
    {
      num: '02',
      title: t('Quality Products', 'منتجات عالية الجودة'),
      text: t('We focus on supplying medicines and medical equipment that meet healthcare expectations.', 'نركز على توفير الأدوية والمعدات الطبية بما يلبي توقعات القطاع الصحي.'),
    },
    {
      num: '03',
      title: t('Customer Commitment', 'الالتزام بالعملاء'),
      text: t('We are dedicated to responsive support and strong service standards.', 'نكرس جهودنا لتقديم دعم سريع ومعايير خدمة قوية.'),
    },
    {
      num: '04',
      title: t('Professional Approach', 'أسلوب احترافي'),
      text: t('We work with integrity, clear communication, and responsibility.', 'نعمل بالنزاهة والتواصل الواضح والمسؤولية.'),
    },
    {
      num: '05',
      title: t('Long-Term Partnerships', 'شراكات طويلة الأمد'),
      text: t('We believe in building lasting business relationships based on trust and value.', 'نؤمن ببناء علاقات عمل مستمرة قائمة على الثقة والقيمة.'),
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#F7FAFD]">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          badge={t('Our Strengths', 'نقاط قوتنا')}
          title={t('Why Choose Us', 'لماذا نحن')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 60} className={i >= 3 ? 'lg:col-span-1' : ''}>
              <div className="bg-white rounded-[20px] px-7 py-9 shadow-[0_2px_16px_rgba(25,70,130,0.06)] border border-[rgba(41,104,168,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(25,70,130,0.14)] relative overflow-hidden group h-full flex flex-col">
                <div className={`absolute top-0 ${isRtl ? 'right-0 rounded-l' : 'left-0 rounded-r'} w-1 h-0 bg-gradient-to-b from-[#2968A8] to-[#4A8ACF] group-hover:h-full transition-all duration-500`} />
                <div className="text-[2.6rem] font-extrabold leading-none mb-3.5 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] bg-clip-text text-transparent opacity-20 group-hover:opacity-50 transition-opacity duration-300">
                  {item.num}
                </div>
                <h3 className="text-[1.08rem] font-bold text-[#1A2B3D] mb-2.5">{item.title}</h3>
                <p className="text-[0.9rem] text-slate-500 leading-[1.75]">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
