
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Music } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-1.5 shadow-xl border border-slate-100 flex-shrink-0">
                 <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=200" alt="TOP CLINICS" className="w-full h-full object-cover rounded-xl" />
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tighter">TOP CLINICS GUIDE</span>
            </div>
            <p className="text-slate-500 mb-6 max-w-sm font-medium leading-[1.8]">
              الدليل الأول والحصري لأفضل مراكز طب الأسنان في مصر. نسعى لتوفير تجربة حجز متطورة ورعاية صحية تليق بكم من خلال شبكتنا المختارة بعناية.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="https://www.facebook.com/share/1BQgLCiY36/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#1877F2] hover:border-[#1877F2] transition-all shadow-sm"><Facebook size={22} /></a>
              <a href="https://www.instagram.com/medicalcenter884?igsh=djlybHpsb3QxYXFt" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#E4405F] hover:border-[#E4405F] transition-all shadow-sm"><Instagram size={22} /></a>
              <a href="https://www.tiktok.com/@top.clinic.guide?_r=1&_t=ZS-95yRyzvoQNx" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-black hover:border-black transition-all shadow-sm">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                </svg>
              </a>
              <a href="https://whatsapp.com/channel/0029Vb7xxCo9mrGdpIFx7y04" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-500 hover:border-emerald-500 transition-all shadow-sm">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
                   <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.011 3.205l-.654 2.388 2.454-.644c.915.498 1.865.758 2.957.758h.001c3.181 0 5.766-2.586 5.767-5.766 0-3.18-2.585-5.766-5.766-5.766zm3.365 8.147c-.139.394-.805.722-1.112.766-.273.039-.623.064-1.02-.065-.259-.084-.576-.201-.983-.377-1.734-.748-2.846-2.518-2.932-2.632-.086-.114-.707-.936-.707-1.785 0-.849.444-1.267.604-1.442.16-.175.348-.218.463-.218.115 0 .231.001.332.005.109.004.253-.041.396.301.147.35.503 1.226.547 1.314.043.088.072.19.014.305-.058.116-.087.188-.174.288-.087.1-.183.224-.261.302-.087.087-.179.182-.077.357.102.175.452.747.969 1.207.666.592 1.228.776 1.402.864.175.088.277.073.379-.044.103-.117.438-.511.554-.686.117-.176.234-.147.394-.088.16.059 1.012.478 1.186.565.174.088.29.132.332.204.043.073.043.421-.096.814z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-lg font-black text-slate-900">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 hover:text-primary font-bold transition-all">الرئيسية</Link></li>
              <li><Link to="/clinics" className="text-slate-500 hover:text-primary font-bold transition-all">ابحث عن عيادة</Link></li>
              <li><Link to="/blog" className="text-slate-500 hover:text-primary font-bold transition-all">المـدونـة</Link></li>
              <li><Link to="/join" className="text-slate-500 hover:text-primary font-bold transition-all">انضم إلينا كعيادة</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h3 className="text-lg font-black text-slate-900">تواصل معنا</h3>
            <ul className="space-y-6">
              <li className="flex items-center space-x-4 space-x-reverse group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <span className="font-bold text-slate-700 font-mono">+20 111 214 5385</span>
              </li>
              <li className="flex items-center space-x-4 space-x-reverse group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <span className="font-bold text-slate-700">info@topclinics.online</span>
              </li>
              <li className="flex items-center space-x-4 space-x-reverse group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <MapPin size={18} />
                </div>
                <span className="font-bold text-slate-700">القاهرة، مصر</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-16 pt-16 pb-8">
          <div className="max-w-4xl mx-auto text-center space-y-8 bg-slate-100 p-12 rounded-[3.5rem] border border-slate-200 shadow-inner group">
            <h3 className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors">هل تمتلك عيادة أسنان؟</h3>
            <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto font-medium">
              انضم إلى نخبة عيادات الأسنان في مصر وكن جزءاً من الدليل الأول الذي يثق به آلاف المرضى شهرياً لتحسين ظهورك الرقمي وإدارة حجوزاتك باحترافية.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://wa.me/201112145385" 
                target="_blank"
                rel="noreferrer"
                className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/20"
              >
                سجل عيادتك الآن
              </a>
              <Link 
                to="/blog" 
                className="text-slate-600 hover:text-primary font-black text-lg px-8 py-5 transition-colors"
              >
                تعرف على المزايا
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-400 font-bold">
          <div className="space-y-1 text-center md:text-right">
            <p>© {new Date().getFullYear()} TOP CLINICS GUIDE. جميع الحقوق محفوظة.</p>
            <p className="text-[10px] opacity-70">
              تم التطوير بكل حب بواسطة فريق <a href="https://www.salemx.online" target="_blank" rel="noreferrer" className="text-primary hover:underline">Sleem x Marketing</a>
            </p>
          </div>
          <div className="flex gap-8">
             <a href="#" className="hover:text-primary">سياسة الخصوصية</a>
             <a href="#" className="hover:text-primary">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
