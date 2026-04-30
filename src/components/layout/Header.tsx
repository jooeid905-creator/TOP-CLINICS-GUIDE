
import { Link, useLocation } from 'react-router-dom';
import { Home, ClipboardList, Search, Menu, X, Stethoscope, BookOpen, Facebook, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'الرئيسية', path: '/', icon: Home },
    { name: 'العيادات', path: '/clinics', icon: Search },
    { name: 'المدونة', path: '/blog', icon: BookOpen },
    { name: 'انضم كعيادة', path: '/join', icon: ClipboardList },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className={`mx-auto w-[92%] max-w-7xl transition-all duration-700 ${isScrolled ? 'scale-[0.98]' : 'scale-100'}`}>
        <div className="glass px-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] h-22 flex items-center justify-between border-white/60">
          <Link to="/" className="flex items-center gap-5 group">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-1.5 group-hover:scale-110 transition-all duration-500 shadow-xl border border-slate-100 flex-shrink-0">
               <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=200" alt="TOP CLINICS GUIDE" className="w-full h-full object-cover rounded-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-black text-slate-900 leading-none tracking-tighter whitespace-nowrap">TOP CLINICS GUIDE</span>
              <span className="text-[9px] lg:text-[10px] text-primary font-black uppercase tracking-[0.3em] lg:tracking-[0.5em] mt-1.5 opacity-80">Premium Dental Network</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 bg-slate-50/50 p-1.5 rounded-full border border-slate-100/50">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-8 py-3 rounded-full text-sm font-bold transition-all duration-500 ${
                  isActive(item.path) 
                  ? 'bg-white text-primary shadow-[0_4px_15px_rgba(0,0,0,0.05)] scale-105' 
                  : 'text-slate-500 hover:text-primary hover:bg-white/50'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Support & Socials */}
          <div className="hidden lg:flex items-center gap-6">
             <div className="flex items-center gap-2">
               <a href="https://www.facebook.com/share/1BQgLCiY36/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#1877F2] transition-all" title="Facebook"><Facebook size={18} /></a>
               <a href="https://www.instagram.com/medicalcenter884?igsh=djlybHpsb3QxYXFt" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-[#E4405F] transition-all" title="Instagram"><Instagram size={18} /></a>
               <a href="https://www.tiktok.com/@top.clinic.guide?_r=1&_t=ZS-95yRyzvoQNx" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-black transition-all" title="TikTok">
                 <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                   <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                 </svg>
               </a>
               <a href="https://whatsapp.com/channel/0029Vb7xxCo9mrGdpIFx7y04" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-emerald-500 transition-all" title="WhatsApp Channel">
                 <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                   <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.011 3.205l-.654 2.388 2.454-.644c.915.498 1.865.758 2.957.758h.001c3.181 0 5.766-2.586 5.767-5.766 0-3.18-2.585-5.766-5.766-5.766zm3.365 8.147c-.139.394-.805.722-1.112.766-.273.039-.623.064-1.02-.065-.259-.084-.576-.201-.983-.377-1.734-.748-2.846-2.518-2.932-2.632-.086-.114-.707-.936-.707-1.785 0-.849.444-1.267.604-1.442.16-.175.348-.218.463-.218.115 0 .231.001.332.005.109.004.253-.041.396.301.147.35.503 1.226.547 1.314.043.088.072.19.014.305-.058.116-.087.188-.174.288-.087.1-.183.224-.261.302-.087.087-.179.182-.077.357.102.175.452.747.969 1.207.666.592 1.228.776 1.402.864.175.088.277.073.379-.044.103-.117.438-.511.554-.686.117-.176.234-.147.394-.088.16.059 1.012.478 1.186.565.174.088.29.132.332.204.043.073.043.421-.096.814z"/>
                 </svg>
               </a>
             </div>
             <a 
               href="https://wa.me/201112145385" 
               target="_blank"
               rel="noreferrer"
               className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-primary transition-all duration-500 shadow-lg"
             >
               الدعم الفني
             </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-3 text-slate-600 hover:text-primary transition-colors glass rounded-2xl border-white/40"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="lg:hidden absolute top-full left-0 w-full mt-4 bg-white/95 backdrop-blur-2xl rounded-[3rem] shadow-2xl border border-white/50 overflow-hidden"
            >
              <div className="p-8 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center p-5 rounded-2xl text-lg font-black transition-all ${
                      isActive(item.path) 
                      ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                      : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="ml-4" size={24} />
                    {item.name}
                  </Link>
                ))}
                <div className="h-px bg-slate-100 my-4" />
                <div className="flex justify-center gap-4 mb-4">
                  <a href="https://www.facebook.com/share/1BQgLCiY36/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#1877F2] transition-all"><Facebook size={20} /></a>
                  <a href="https://www.instagram.com/medicalcenter884?igsh=djlybHpsb3QxYXFt" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#E4405F] transition-all"><Instagram size={20} /></a>
                  <a href="https://www.tiktok.com/@top.clinic.guide?_r=1&_t=ZS-95yRyzvoQNx" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-black transition-all">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                    </svg>
                  </a>
                  <a href="https://whatsapp.com/channel/0029Vb7xxCo9mrGdpIFx7y04" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-emerald-500 transition-all">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.011 3.205l-.654 2.388 2.454-.644c.915.498 1.865.758 2.957.758h.001c3.181 0 5.766-2.586 5.767-5.766 0-3.18-2.585-5.766-5.766-5.766zm3.365 8.147c-.139.394-.805.722-1.112.766-.273.039-.623.064-1.02-.065-.259-.084-.576-.201-.983-.377-1.734-.748-2.846-2.518-2.932-2.632-.086-.114-.707-.936-.707-1.785 0-.849.444-1.267.604-1.442.16-.175.348-.218.463-.218.115 0 .231.001.332.005.109.004.253-.041.396.301.147.35.503 1.226.547 1.314.043.088.072.19.014.305-.058.116-.087.188-.174.288-.087.1-.183.224-.261.302-.087.087-.179.182-.077.357.102.175.452.747.969 1.207.666.592 1.228.776 1.402.864.175.088.277.073.379-.044.103-.117.438-.511.554-.686.117-.176.234-.147.394-.088.16.059 1.012.478 1.186.565.174.088.29.132.332.204.043.073.043.421-.096.814z"/>
                    </svg>
                  </a>
                </div>
                <a 
                  href="https://wa.me/201112145385"
                  className="flex items-center justify-center p-5 rounded-2xl bg-slate-900 text-white text-lg font-black"
                >
                  تواصل عبر الواتساب
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
