import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { HeartbeatIcon, ShieldIcon, UsersIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Logo from './Logo';

const About: React.FC = () => {
  const { t, isRtl } = useLanguage();

  const stats = [
    { icon: <HeartbeatIcon className="w-5 h-5" />, label: t('Healthcare Excellence', 'التميز الصحي') },
    { icon: <ShieldIcon className="w-5 h-5" />, label: t('Trusted & Reliable', 'موثوق وآمن') },
    { icon: <UsersIcon className="w-5 h-5" />, label: t('Professional Team', 'فريق احترافي') },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          badge={t('Who We Are', 'من نحن')}
          title={t('About Us', 'من نحن')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 items-center">
          {/* Image Card */}
          <Reveal>
            <div
              className="relative rounded-[28px] p-16 flex items-center justify-center overflow-hidden min-h-[400px] shadow-[0_8px_40px_rgba(25,70,130,0.12)]"
              style={{ background: 'linear-gradient(160deg, #163D66 0%, #2968A8 40%, #3B7DC4 100%)' }}
            >
              <div className="absolute w-[220px] h-[220px] border-[3px] border-white/[0.12] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[ringPulse_4s_ease-in-out_infinite]" />
              {/* Logo — uses centralized Logo component */}
              <div className="relative z-[2]">
                <Logo size={160} variant="about" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent text-center z-[3]">
                <span className="text-white font-bold text-lg block">
                  {t('Noor Alshifa Alarabi', 'نور الشفاء العربي')}
                </span>
                <small className="text-white/70 text-sm">
                  {t('Medicines & Medical Equipment', 'الأدوية والمعدات الطبية')}
                </small>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={100}>
            <h3 className="text-lg text-[#2968A8] font-semibold mb-4 tracking-tight">
              {t('Your Trusted Healthcare Partner', 'شريكك الموثوق في الرعاية الصحية')}
            </h3>
            <p className="text-[1.05rem] leading-[1.9] text-slate-700 mb-9">
              {t(
                'Noor Alshifa Alarabi is a trusted company specializing in medicines and medical equipment. We are committed to supporting healthcare providers, businesses, and clients with reliable products, professional service, and consistent quality. Our work is built on trust, responsibility, and a dedication to meeting healthcare needs with excellence.',
                'نور الشفاء العربي شركة متخصصة في الأدوية والمعدات الطبية، وملتزمة بدعم مقدمي الرعاية الصحية والشركات والعملاء من خلال منتجات موثوقة وخدمة احترافية وجودة ثابتة. يقوم عملنا على الثقة والمسؤولية والحرص على تلبية احتياجات القطاع الصحي بأعلى مستوى من التميز.'
              )}
            </p>
            <div className={`flex gap-4 flex-wrap ${isRtl ? 'flex-row-reverse' : ''}`}>
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 px-5 py-3.5 bg-[#F2F8FE] rounded-[14px] transition-all duration-300 border border-[#E6F0FA] flex-1 min-w-[180px] hover:-translate-y-[3px] hover:shadow-[0_4px_24px_rgba(25,70,130,0.08)] hover:border-[#4A8ACF] ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#2968A8] shadow-[0_1px_3px_rgba(25,70,130,0.04)] shrink-0">
                    {stat.icon}
                  </div>
                  <span className="text-[0.82rem] font-semibold text-[#1D4F82] leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
