
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Calendar, Clock, MapPin, ClipboardList, ArrowRight, Phone } from 'lucide-react';

export default function ConfirmationPage() {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="bg-red-50 text-red-500 p-6 rounded-full">
           <CheckCircle2 size={64} className="opacity-20" />
        </div>
        <h2 className="text-2xl font-bold">عذراً، لم يتم العثور على بيانات الحجز</h2>
        <Link to="/" className="text-primary font-bold underline">العودة للرئيسية</Link>
      </div>
    );
  }

  return (
    <div className="py-24 px-4">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: 'spring', damping: 10, stiffness: 100 }}
           className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-primary/30"
        >
          <CheckCircle2 size={48} />
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-black text-slate-900"
          >
            تم استلام حجزك بنجاح!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 max-w-lg mx-auto"
          >
            شكراً لك يا <span className="text-slate-900 font-bold">{booking.client_name}</span>. تم إرسال طلب الحجز للعيادة، وسيصلك اتصال لتأكيد الموعد النهائي قريباً.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 shadow-xl shadow-slate-200/50 text-right space-y-8"
        >
          <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-50 pb-4">
            <ClipboardList size={20} className="text-primary" />
            <span>ملخص الحجز</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-6">
               <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0"><MapPin size={20} /></div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase mb-1">العيادة</div>
                    <div className="font-bold text-slate-900">{booking.clinic_name}</div>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/5 text-primary rounded-xl shrink-0"><ClipboardList size={20} /></div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase mb-1">الخدمة</div>
                    <div className="font-bold text-slate-900">{booking.service_name}</div>
                  </div>
               </div>
            </div>

            <div className="space-y-6">
               <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/5 text-secondary rounded-xl shrink-0"><Calendar size={20} /></div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase mb-1">التاريخ</div>
                    <div className="font-bold text-slate-900">{booking.date}</div>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/5 text-secondary rounded-xl shrink-0"><Clock size={20} /></div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase mb-1">الوقت</div>
                    <div className="font-bold text-slate-900">{booking.time}</div>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-between">
             <div className="flex items-center gap-3">
                <Phone className="text-slate-400" size={18} />
                <span className="text-sm font-bold text-slate-600">رقم التواصل المسجل:</span>
                <span className="font-bold text-slate-900 underline">{booking.client_phone}</span>
             </div>
             <motion.div 
               animate={{ x: [0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 1.5 }}
               className="hidden sm:block text-primary"
             >
                <ArrowRight size={20} />
             </motion.div>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-4 justify-center">
           <Link 
            to="/" 
            className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all flex items-center gap-3"
           >
             <ArrowRight size={20} />
             <span>العودة للرئيسية</span>
           </Link>
           <button 
            onClick={() => window.print()}
            className="px-10 py-4 border border-slate-200 text-slate-900 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all shadow-sm"
           >
             طباعة الملخص
           </button>
        </div>
      </div>
    </div>
  );
}
