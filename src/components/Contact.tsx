import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_LINK, EMAIL, EMAIL_LINK } from '../constants';
import { WhatsAppIcon, MapPinIcon, BriefcaseIcon, EmailIcon, SendIcon, CheckCircleIcon } from './Icons';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const Contact: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, boolean> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) errs.fullName = true;
    if (!form.phone.trim() || !/^[\d\s+\-()]{7,20}$/.test(form.phone.trim())) errs.phone = true;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = true;
    if (!form.message.trim() || form.message.trim().length < 5) errs.message = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSuccess(true);
      setForm({ fullName: '', phone: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 6000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: false }));
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3.5 bg-white border-2 rounded-[14px] text-[0.93rem] text-slate-700 transition-all duration-300 outline-none ${
      errors[field]
        ? 'border-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.08)]'
        : 'border-[#EBF1F7] focus:border-[#2968A8] focus:shadow-[0_0_0_4px_rgba(41,104,168,0.1)]'
    }`;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          badge={t('Get in Touch', 'تواصل معنا')}
          title={t('Contact Us', 'اتصل بنا')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          {/* Info */}
          <Reveal>
            <div className="bg-[#F7FAFD] rounded-[20px] p-8 mb-6 border border-[#EBF1F7]">
              {[
                {
                  icon: <BriefcaseIcon className="w-[22px] h-[22px]" />,
                  iconClass: 'bg-[#E6F0FA] text-[#2968A8]',
                  label: t('Company', 'الشركة'),
                  value: t('Noor Alshifa Alarabi', 'نور الشفاء العربي'),
                  isLink: false,
                  href: '',
                },
                {
                  icon: <MapPinIcon className="w-[22px] h-[22px]" />,
                  iconClass: 'bg-[#E6F0FA] text-[#2968A8]',
                  label: t('Location', 'الموقع'),
                  value: t('Libya - Misrata - Al-Zarouq', 'ليبيا - مصراتة - الزروق'),
                  isLink: false,
                  href: '',
                },
                {
                  icon: <EmailIcon className="w-[22px] h-[22px]" />,
                  iconClass: 'bg-[#E6F0FA] text-[#2968A8]',
                  label: t('Email', 'البريد الإلكتروني'),
                  value: EMAIL,
                  isLink: true,
                  href: EMAIL_LINK,
                },
                {
                  icon: <WhatsAppIcon className="w-[22px] h-[22px]" />,
                  iconClass: 'bg-[rgba(37,211,102,0.12)] text-[#25D366]',
                  label: t('WhatsApp', 'واتساب'),
                  value: '+218 91 861 5094',
                  isLink: true,
                  href: WHATSAPP_LINK,
                },
              ].map((item, i, arr) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 py-4 ${i < arr.length - 1 ? 'border-b border-[#EBF1F7]' : ''} ${i === 0 ? 'pt-0' : ''} ${i === arr.length - 1 ? 'pb-0' : ''} group ${isRtl ? 'flex-row-reverse text-right' : ''}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${item.iconClass} group-hover:bg-[#2968A8] group-hover:text-white`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-[0.82rem] font-bold text-[#1A2B3D] mb-0.5 uppercase tracking-wide">{item.label}</h4>
                    {item.isLink ? (
                      <a href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'} className="text-[0.95rem] text-slate-700 hover:text-[#2968A8] transition-colors break-all">{item.value}</a>
                    ) : (
                      <p className="text-[0.95rem] text-slate-700">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-[20px] overflow-hidden min-h-[180px] flex flex-col items-center justify-center p-8 text-center relative"
              style={{ background: 'linear-gradient(160deg, #163D66 0%, #2968A8 40%, #3B7DC4 100%)' }}
            >
              <div className="text-white mb-3.5 animate-[pinBounce_2s_ease-in-out_infinite]">
                <MapPinIcon className="w-10 h-10" />
              </div>
              <span className="text-white font-bold text-[1.05rem] block mb-1">
                {t('Libya - Misrata - Al-Zarouq', 'ليبيا - مصراتة - الزروق')}
              </span>
              <span className="text-white/60 text-[0.82rem] font-medium">
                {t('Our Location', 'موقعنا')}
              </span>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={100}>
            <div className="bg-[#F7FAFD] rounded-[20px] p-11 max-lg:p-7 shadow-[0_2px_10px_rgba(25,70,130,0.06)] border border-[#EBF1F7]">
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <label className="block text-[0.85rem] font-semibold text-[#1A2B3D] mb-2">{t('Full Name', 'الاسم الكامل')}</label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder={t('Enter your full name', 'أدخل اسمك الكامل')}
                      className={inputClass('fullName')}
                      autoComplete="name"
                    />
                    {errors.fullName && (
                      <span className="block text-[0.78rem] text-red-500 mt-1.5 font-medium animate-[errorSlide_0.3s_ease]">
                        {t('Please enter your full name', 'يرجى إدخال الاسم الكامل')}
                      </span>
                    )}
                  </div>
                  <div>
                    <label className="block text-[0.85rem] font-semibold text-[#1A2B3D] mb-2">{t('Phone Number', 'رقم الهاتف')}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t('Enter your phone number', 'أدخل رقم هاتفك')}
                      className={inputClass('phone')}
                      autoComplete="tel"
                    />
                    {errors.phone && (
                      <span className="block text-[0.78rem] text-red-500 mt-1.5 font-medium animate-[errorSlide_0.3s_ease]">
                        {t('Please enter your phone number', 'يرجى إدخال رقم الهاتف')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-[0.85rem] font-semibold text-[#1A2B3D] mb-2">{t('Email Address', 'البريد الإلكتروني')}</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t('Enter your email address', 'أدخل بريدك الإلكتروني')}
                    className={inputClass('email')}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span className="block text-[0.78rem] text-red-500 mt-1.5 font-medium animate-[errorSlide_0.3s_ease]">
                      {t('Please enter a valid email address', 'يرجى إدخال بريد إلكتروني صحيح')}
                    </span>
                  )}
                </div>

                <div className="mb-5">
                  <label className="block text-[0.85rem] font-semibold text-[#1A2B3D] mb-2">{t('Message', 'الرسالة')}</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t('Write your message here...', 'اكتب رسالتك هنا...')}
                    rows={5}
                    className={`${inputClass('message')} resize-y min-h-[110px]`}
                  />
                  {errors.message && (
                    <span className="block text-[0.78rem] text-red-500 mt-1.5 font-medium animate-[errorSlide_0.3s_ease]">
                      {t('Please enter your message', 'يرجى إدخال الرسالة')}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 text-[1.02rem] font-semibold rounded-full text-white shadow-[0_4px_20px_rgba(41,104,168,0.35)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(41,104,168,0.45)] relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #2968A8 0%, #4A8ACF 100%)' }}
                >
                  <SendIcon />
                  <span>{t('Send Message', 'إرسال الرسالة')}</span>
                </button>

                {success && (
                  <div className={`flex items-center gap-3 px-5 py-4 mt-5 bg-[rgba(16,185,129,0.08)] border border-[rgba(16,185,129,0.2)] rounded-[14px] text-emerald-500 font-semibold text-[0.9rem] animate-[successFade_0.5s_ease] ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <CheckCircleIcon className="w-6 h-6 shrink-0" />
                    <span>{t('Thank you! Your message has been sent successfully.', 'شكراً لك! تم إرسال رسالتك بنجاح.')}</span>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
