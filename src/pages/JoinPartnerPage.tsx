
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, User, Stethoscope, Phone, MapPin, Send, ArrowRight } from 'lucide-react';

export default function JoinPartnerPage() {
  const [form, setForm] = useState({
    clinicName: '',
    doctorName: '',
    specialty: '',
    phone: '',
    area: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `مرحباً، أرغب في الانضمام إلى منصة دليل العيادات.
إليك بياناتي:
- اسم العيادة: ${form.clinicName}
- اسم الطبيب: ${form.doctorName}
- التخصص: ${form.specialty}
- رقم الهاتف: ${form.phone}
- المنطقة: ${form.area}`;

    const whatsappUrl = `https://wa.me/201112145385?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="py-32 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 mb-16"
        >
          <div className="inline-flex items-center gap-3 bg-primary/5 px-6 py-2 rounded-full text-primary font-black text-xs uppercase tracking-widest">
            للعيادات والمراكز الطبية
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">انضم إلى <span className="text-primary text-gradient">النخبة</span></h1>
          <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">
            كن جزءاً من أكبر شبكة طبية في مصر لعام 2026. املأ البيانات التالية وسيقوم فريقنا بالتواصل معك لتفعيل حسابك.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="card-premium p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">اسم العيادة / المركز</label>
                  <div className="relative group">
                    <Building2 className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                    <input
                      required
                      type="text"
                      value={form.clinicName}
                      onChange={(e) => setForm({...form, clinicName: e.target.value})}
                      placeholder="عيادة النور"
                      className="input-premium pr-14"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">اسم الطبيب المسؤول</label>
                  <div className="relative group">
                    <User className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                    <input
                      required
                      type="text"
                      value={form.doctorName}
                      onChange={(e) => setForm({...form, doctorName: e.target.value})}
                      placeholder="د. محمد الجوهري"
                      className="input-premium pr-14"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">التخصص الطبي</label>
                  <div className="relative group">
                    <Stethoscope className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                    <input
                      required
                      type="text"
                      value={form.specialty}
                      onChange={(e) => setForm({...form, specialty: e.target.value})}
                      placeholder="طب الأسنان / جلدية / عيون"
                      className="input-premium pr-14"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">رقم تواصل العيادة (واتساب)</label>
                  <div className="relative group">
                    <Phone className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      placeholder="01xxxxxxxxx"
                      className="input-premium pr-14"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">المنطقة والمدينة</label>
                  <div className="relative group">
                    <MapPin className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                    <input
                      required
                      type="text"
                      value={form.area}
                      onChange={(e) => setForm({...form, area: e.target.value})}
                      placeholder="القاهرة، مدينة نصر"
                      className="input-premium pr-14"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100/50">
                  <p className="text-xs text-slate-400 leading-loose text-center font-bold">
                    بالضغط على "تأكيد الطلب"، سيتم فتح الواتساب لمشاركة بياناتك مع فريق الدعم الفني لدينا لإتمام عملية التسجيل.
                  </p>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-6 rounded-[2rem] text-xl shadow-2xl shadow-primary/30">
              <Send size={24} />
              <span>إرسال الطلب وإتمام التسجيل</span>
            </button>
          </form>
        </motion.div>
        
        <div className="mt-12 text-center text-slate-400 text-sm font-bold flex items-center justify-center gap-3">
          <ArrowRight size={16} />
          <span>لديك استفسار؟ تواصل معنا مباشرة على الواتساب</span>
        </div>
      </div>
    </div>
  );
}
