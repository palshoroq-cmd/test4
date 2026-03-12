import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MedicalCrossIcon, HeartbeatIcon, ShieldIcon, TruckIcon, ChatIcon, ShieldCheckIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const Products: React.FC = () => {
  const { t } = useLanguage();

  const products = [
    {
      icon: <MedicalCrossIcon />,
      title: t('Medicines', 'الأدوية'),
      text: t('High-quality pharmaceutical products supplied with a focus on safety, reliability, and healthcare standards.', 'منتجات دوائية عالية الجودة يتم توفيرها مع التركيز على السلامة والموثوقية ومعايير الرعاية الصحية.'),
    },
    {
      icon: <HeartbeatIcon className="w-8 h-8" />,
      title: t('Medical Equipment', 'المعدات الطبية'),
      text: t('Professional medical equipment designed to support healthcare facilities and medical operations efficiently.', 'معدات طبية احترافية مصممة لدعم المنشآت الصحية والعمليات الطبية بكفاءة.'),
    },
    {
      icon: <ShieldIcon className="w-8 h-8" />,
      title: t('Healthcare Supplies', 'المستلزمات الصحية'),
      text: t('Essential healthcare and clinical supplies delivered with consistency and attention to quality.', 'مستلزمات صحية وسريرية أساسية يتم توفيرها بجودة ثابتة وعناية بالتفاصيل.'),
    },
    {
      icon: <TruckIcon />,
      title: t('Distribution & Delivery', 'التوزيع والتوصيل'),
      text: t('Reliable coordination and timely delivery to ensure products reach clients efficiently.', 'تنسيق موثوق وتسليم في الوقت المناسب لضمان وصول المنتجات بكفاءة.'),
    },
    {
      icon: <ChatIcon />,
      title: t('Client Support', 'دعم العملاء'),
      text: t('Responsive communication and dependable service to support ongoing client needs.', 'تواصل سريع وخدمة موثوقة لدعم احتياجات العملاء بشكل مستمر.'),
    },
    {
      icon: <ShieldCheckIcon />,
      title: t('Quality Commitment', 'الالتزام بالجودة'),
      text: t('A strong commitment to maintaining professional standards across all products and services.', 'التزام قوي بالحفاظ على المعايير المهنية في جميع المنتجات والخدمات.'),
    },
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          badge={t('What We Offer', 'ماذا نقدم')}
          title={t('Products & Services', 'المنتجات والخدمات')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="bg-white rounded-[20px] px-7 pt-10 pb-9 text-center shadow-[0_2px_16px_rgba(25,70,130,0.06)] border border-[rgba(41,104,168,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(25,70,130,0.14)] relative overflow-hidden group h-full">
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2968A8] to-[#4A8ACF] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
                <div className="mb-5">
                  <div className="w-[76px] h-[76px] mx-auto bg-[#E6F0FA] rounded-[14px] flex items-center justify-center text-[#2968A8] transition-all duration-300 group-hover:bg-[#2968A8] group-hover:text-white group-hover:scale-[1.08] group-hover:rounded-full group-hover:shadow-[0_8px_24px_rgba(41,104,168,0.3)]">
                    {product.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#1A2B3D] mb-2.5">{product.title}</h3>
                <p className="text-[0.9rem] text-slate-500 leading-[1.75]">{product.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
