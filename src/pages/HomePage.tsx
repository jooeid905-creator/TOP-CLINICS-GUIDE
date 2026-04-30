
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, ShieldCheck, Clock, Award, ArrowLeft, Star, Facebook, Instagram, MessageCircle, Share2, Sparkles, BookOpen, AlertTriangle, Music, MessageSquare } from 'lucide-react';
import { apiService } from '../services/api';
import { Clinic } from '../types';
import ClinicCard from '../components/ui/ClinicCard';
import { ClinicSkeleton } from '../components/ui/Skeleton';
import SEO from '../components/layout/SEO';

export default function HomePage() {
  const navigate = useNavigate();
  const [featuredClinics, setFeaturedClinics] = useState<Clinic[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1600',
      title: 'TOP CLINICS',
      caption: 'دليلكم الأول لأفضل مراكز طب الأسنان المتخصصة في مصر لعام 2026',
      color: 'from-primary/10'
    },
    {
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1600',
      title: 'ابتسامة هوليود',
      caption: 'احصل على الابتسامة التي تحلم بها مع نخبة من الاستشاريين في زراعة وتجميل الأسنان',
      color: 'from-blue-100/50'
    },
    {
      image: 'https://images.unsplash.com/photo-1629124403164-3e9a7e6e5a5c?auto=format&fit=crop&q=80&w=1600',
      title: 'رعاية فائقة',
      caption: 'تجربة حجز سلسة وخدمات طبية تليق بكم وبأبنائكم في بيئة آمنة ومتطورة',
      color: 'from-secondary/10'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const data = await apiService.getClinics();
        setFeaturedClinics(data.slice(0, 3));
        
        // Get unique areas with safety check
        const uniqueAreas = Array.from(new Set(data.map(c => c.data.address?.split('،')[0].trim()).filter(Boolean)));
        setAreas(uniqueAreas.slice(0, 6)); // Show first 6 areas
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClinics();
  }, []);

  const articles = [
    { 
      title: 'كيف تحافظ على تقويم أسنانك؟', 
      desc: 'دليل شامل للعناية اليومية بالتقويم لتجنب الالتهابات والحصول على أفضل نتائج.', 
      icon: <BookOpen size={40} className="text-primary" />,
      tag: 'نصائح طبية'
    },
    { 
      title: 'أضرار إهمال غسل الأسنان', 
      desc: 'تعرف على التبعات الخطيرة لتراكم الجير والبلاك على صحة الجسم بشكل عام.', 
      icon: <AlertTriangle size={40} className="text-red-500" />,
      tag: 'تحذير طبي'
    },
    { 
      title: 'أحدث تقنيات تبييض الأسنان', 
      desc: 'مقارنة شاملة بين التبييض المنزلي والليزر في العيادة وأيهما الأنسب لك.', 
      icon: <Sparkles size={40} className="text-blue-500" />,
      tag: 'جمال'
    }
  ];

  return (
    <div className="space-y-0">
      <SEO 
        title="الرئيسية" 
        description="الدليل الشامل لأفضل عيادات الأسنان في مصر. ابحث عن أفضل العيادات في منطقتك واحجز موعدك بسهولة." 
      />
      <AnimatePresence>
        {/* Hero Slider Section - Optimized for Light Mode */}
        <section className="relative h-screen min-h-[800px] overflow-hidden bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <img 
                src={slides[currentSlide].image} 
                alt="slide" 
                className="w-full h-full object-cover opacity-20" 
              />
              <div className={`absolute inset-0 bg-gradient-to-l ${slides[currentSlide].color} via-white/80 to-white`} />
            </motion.div>
          </AnimatePresence>
          
          <div className="container mx-auto px-8 relative z-10 h-full flex items-center pt-32">
            <div className="max-w-5xl text-right space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-4 bg-primary/5 border border-primary/10 px-8 py-3 rounded-full text-primary font-black text-[10px] uppercase tracking-[0.4em]"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
                TOP CLINICS GUIDE: الدليل الأول في مصر
              </motion.div>
              
              <div className="space-y-4">
                <motion.h1
                  key={`title-${currentSlide}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-6xl md:text-8xl lg:text-[7rem] font-black text-slate-900 leading-[0.9] tracking-tighter"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                <motion.p
                  key={`caption-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-500 text-xl md:text-2xl lg:text-3xl font-medium max-w-4xl leading-relaxed"
                >
                  {slides[currentSlide].caption}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-8 pt-10"
              >
                <Link to="/clinics" className="btn-primary min-w-[320px] text-3xl py-7 rounded-[2.5rem] shadow-2xl shadow-primary/30">
                  احجز الآن
                  <ArrowLeft size={32} />
                </Link>
                
                <div className="flex flex-col items-center sm:items-start gap-4">
                  <div className="flex gap-4">
                    {[
                      { icon: Facebook, color: 'bg-[#1877F2]', href: 'https://www.facebook.com/share/1BQgLCiY36/' },
                      { icon: Instagram, color: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]', href: 'https://www.instagram.com/medicalcenter884?igsh=djlybHpsb3QxYXFt' },
                      { icon: MessageSquare, color: 'bg-[#25D366]', href: 'https://whatsapp.com/channel/0029Vb7xxCo9mrGdpIFx7y04' },
                    ].map((social, i) => (
                      <motion.a 
                        key={i} 
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -8, scale: 1.1 }}
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl ${social.color}`}
                      >
                        <social.icon size={24} />
                      </motion.a>
                    ))}
                    {/* TikTok Custom Icon */}
                    <motion.a 
                      href="https://www.tiktok.com/@top.clinic.guide?_r=1&_t=ZS-95yRyzvoQNx"
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -8, scale: 1.1 }}
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-xl bg-slate-900"
                    >
                      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                      </svg>
                    </motion.a>
                  </div>
                  <div className="text-slate-400 font-bold text-sm mr-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    تواصل معنا عبر منصات التواصل
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-16 right-12 z-20 flex gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  currentSlide === i ? 'w-12 bg-primary' : 'w-2.5 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </section>
      </AnimatePresence>

      {/* Modern Area Filter Section - Dynamic from Data */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-center md:text-right">
            <div className="space-y-4 w-full">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">تصفح حسب <span className="text-gradient">المنطقة</span></h2>
              <p className="text-slate-500 text-lg font-medium">أفضل الأطباء بالقرب منك في جميع أنحاء الجمهورية</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {areas.map((area) => (
              <motion.button
                key={area}
                onClick={() => navigate(`/clinics?search=${area}`)}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-slate-50 border border-slate-100 p-8 rounded-[2.5rem] flex items-center justify-center hover:border-primary hover:bg-white transition-all shadow-sm group min-h-[140px]"
              >
                <span className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors text-center">{area}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Clinics */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="text-right">
              <h2 className="text-3xl font-black text-slate-900 mb-4">العيادات المميزة</h2>
              <p className="text-slate-600 max-w-md">أفضل العيادات التي يوصي بها خبراؤنا والمقيمون من قبل المستخدمين.</p>
            </div>
            <Link to="/clinics" className="text-primary font-bold flex items-center space-x-2 space-x-reverse hover:underline">
              <span>عرض جميع العيادات</span>
              <ArrowLeft size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <ClinicSkeleton key={i} />)
            ) : (
              featuredClinics.map((clinic) => (
                <ClinicCard key={clinic.id} clinic={clinic} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Dental Health Tips (Magwanah) */}
      <section className="py-24 bg-white border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 space-y-6">
            <div className="inline-flex items-center gap-3 bg-slate-50 border border-slate-100 px-6 py-2 rounded-full text-slate-400 font-bold text-xs uppercase tracking-widest leading-none shadow-sm text-center">
               المـدونــــة الـطبـيـــــة
            </div>
            <h2 className="text-5xl font-black text-slate-900 leading-tight">نصائح لصحة <span className="text-gradient">ابتسامتك</span></h2>
            <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">تعلم كيف تعتني بأسنانك وتتجنب المشاكل الصحية الشائعة</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {articles.map((article, i) => (
              <motion.article
                key={i}
                whileHover={{ y: -10 }}
                className="card-premium p-10 space-y-8 group border-transparent hover:border-primary/20"
              >
                <div className="flex justify-between items-start">
                   <div className="p-4 bg-slate-50 rounded-3xl group-hover:scale-110 transition-transform duration-500">
                     {article.icon}
                   </div>
                   <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black">
                     {article.tag}
                   </span>
                </div>
                <div className="space-y-4 text-right">
                   <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors">{article.title}</h3>
                   <p className="text-slate-500 leading-relaxed text-lg font-medium">{article.desc}</p>
                </div>
                <Link to="/blog" className="flex items-center gap-2 text-primary font-black group-hover:gap-4 transition-all">
                   إقرأ المزيد
                   <ArrowLeft size={18} />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-primary to-indigo-600 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden text-center text-white shadow-3xl shadow-primary/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-40" />
          
          <div className="relative z-10 max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">هل تمتلك عيادة <br /> وترغب <span className="text-white/80 italic">بالتميز؟</span></h2>
            <p className="text-2xl text-white/80 font-medium leading-relaxed max-w-3xl mx-auto">
              انضم لأكبر منصة متخصصة لطب الأسنان في مصر، وسهّل عملية الحجز لمئات المرضى يومياً.
            </p>
            <div className="flex flex-wrap gap-8 justify-center pt-6">
              <Link
                to="/join"
                className="bg-primary text-white px-12 py-6 rounded-3xl font-black text-2xl hover:scale-105 transition-all shadow-2xl shadow-primary/40 flex items-center gap-4"
              >
                انضم إلينا كشريك كعيادة
                <ArrowLeft size={32} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
