
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { apiService } from '../../services/api';
import { Clinic, Service, Availability } from '../../types';

export default function FloatingSupport() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [contextClinic, setContextClinic] = useState<{
    clinic: Clinic;
    services: Service[];
    availability: Availability[];
  } | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: 'أهلاً بك! أنا مساعدك الذكي. يمكنني ترشيح أفضل عيادات الأسنان لك أو الإجابة على استفساراتك. كيف أساعدك؟', isBot: true }
  ]);

  const whatsappNumber = "201112145385";
  const whatsappMessage = "مرحباً TOP CLINICS GUIDE، أرغب في الاستفسار عن...";

  useEffect(() => {
    apiService.getClinics().then(setClinics).catch(console.error);
  }, []);

  // Detect context clinic from URL
  useEffect(() => {
    const match = location.pathname.match(/\/clinic\/([^\/]+)/);
    if (match && match[1]) {
      const clinicId = match[1];
      const loadContext = async () => {
        try {
          const all = await apiService.getClinics();
          const found = all.find(c => c.id === clinicId);
          if (found) {
            const [srvs, avai] = await Promise.all([
              apiService.getClinicServices(clinicId).catch(() => []),
              apiService.getClinicAvailability(clinicId).catch(() => [])
            ]);
            setContextClinic({ clinic: found, services: srvs, availability: avai });
            setMessages(prev => [
              ...prev,
              { text: `أهلاً بك! أنا أرى أنك تتصفح الآن عيادة "${found.data.name}". يمكنني مساعدتك بخصوص مواعيدهم، خدماتهم، أو أي استفسار آخر.`, isBot: true }
            ]);
          }
        } catch (e) {
          console.error(e);
        }
      };
      loadContext();
    } else {
      setContextClinic(null);
    }
  }, [location.pathname]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');

    // Realistic AI logic for medical guidance
    setTimeout(() => {
      let response = "عذراً، لم أفهم طلبك جيداً. هل يمكنك تحديد المنطقة (مثل: التجمع، المعادي) أو نوع الخدمة (مثل: تقويم، زراعة)؟";
      const normalizedMessage = userMessage.toLowerCase();
      
      // Context-aware logic if we are on a clinic page
      if (contextClinic) {
        const { clinic, services, availability } = contextClinic;
        const clinicName = clinic.data.name;

        if (normalizedMessage.includes("موعد") || normalizedMessage.includes("وقت") || normalizedMessage.includes("متى") || normalizedMessage.includes("يفتح")) {
          if (availability.length > 0) {
            const daysArabic: Record<string, string> = {
              'Sunday': 'الأحد', 'Monday': 'الاثنين', 'Tuesday': 'الثلاثاء', 'Wednesday': 'الأربعاء', 'Thursday': 'الخميس', 'Friday': 'الجمعة', 'Saturday': 'السبت'
            };
            const times = availability.map(a => `${daysArabic[a.data.day_of_week] || a.data.day_of_week}: ${a.data.start_time} - ${a.data.end_time}`).join('\n');
            response = `مواعيد عيادة "${clinicName}" هي:\n${times}`;
          } else {
            response = `عيادة "${clinicName}" لم تحدد مواعيدها التفصيلية بعد، ولكن يمكنك الحجز مباشرة وسيقومون بالتواصل معك لتأكيد الوقت.`;
          }
          setMessages(prev => [...prev, { text: response, isBot: true }]);
          return;
        }

        if (normalizedMessage.includes("خدمة") || normalizedMessage.includes("بيعملوا إيه") || normalizedMessage.includes("تخصص")) {
          if (services.length > 0) {
            const srvList = services.map(s => `- ${s.data.name} (${s.data.price} ج.م)`).join('\n');
            response = `الخدمات المتوفرة في عيادة "${clinicName}" هي:\n${srvList}`;
          } else {
            response = `عيادة "${clinicName}" تقدم مجموعة متكاملة من خدمات طب الأسنان. يمكنك رؤية القائمة الكاملة في صفحة الخدمات بالأسفل.`;
          }
          setMessages(prev => [...prev, { text: response, isBot: true }]);
          return;
        }

        if (normalizedMessage.includes("عنوان") || normalizedMessage.includes("فين") || normalizedMessage.includes("مكان")) {
          response = `عنوان عيادة "${clinicName}" هو: ${clinic.data.area}، ${clinic.data.address}.`;
          setMessages(prev => [...prev, { text: response, isBot: true }]);
          return;
        }
        
        if (normalizedMessage.includes("سعر") || normalizedMessage.includes("تكلفة") || normalizedMessage.includes("بكام")) {
          const matchedService = services.find(s => normalizedMessage.includes(s.data.name.toLowerCase()));
          if (matchedService) {
            response = `سعر خدمة "${matchedService.data.name}" في عيادة "${clinicName}" هو ${matchedService.data.price} ج.م.`;
          } else {
            response = `الأسعار في عيادة "${clinicName}" تبدأ من ${services.length > 0 ? Math.min(...services.map(s => s.data.price)) : '...'} ج.م. يمكنك رؤية القائمة الكاملة بالأسفل.`;
          }
          setMessages(prev => [...prev, { text: response, isBot: true }]);
          return;
        }
      }

      const matchedClinics = clinics.filter(c => {
        const nameMatch = c.data?.name?.toLowerCase().includes(normalizedMessage);
        const areaMatch = c.data?.area?.toLowerCase().includes(normalizedMessage);
        const serviceMatch = c.services && c.services.some(s => s.data?.name?.toLowerCase().includes(normalizedMessage));
        return nameMatch || areaMatch || serviceMatch;
      });

      if (matchedClinics.length > 0) {
        const c = matchedClinics[0];
        response = `لقد وجدت عيادات مناسبة لك! عيادة "${c.data.name}" في منطقة ${c.data.area || 'غير محددة'} تعتبر خياراً ممتازاً. يمكنك حجز موعد فيها الآن من خلال قسم العيادات.`;
        if (matchedClinics.length > 1) {
          response += ` وهناك أيضاً عيادات أخرى مثل: ${matchedClinics.slice(1, 3).map(cl => cl.data.name).join('، ')}.`;
        }
      } else if (normalizedMessage.includes("موعد") || normalizedMessage.includes("حجز")) {
        response = "عملية الحجز بسيطة جداً: 1. اختر العيادة 2. اضغط على زر 'احجز الآن' بجانب الخدمة 3. سيتم تحويلك فوراً لتأكيد الموعد عبر الواتساب.";
      } else if (normalizedMessage.includes("سعر") || normalizedMessage.includes("تكلفة") || normalizedMessage.includes("بكام")) {
        response = "الأسعار موضحة بالتفصيل داخل صفحة كل عيادة بجانب كل خدمة. كما يمكنك الاطلاع على قسم 'العروض' للحصول على خصومات حصرية.";
      } else if (normalizedMessage.includes("أفضل") || normalizedMessage.includes("ترشيح")) {
        response = "جميع العيادات المسجلة لدينا تمر باختبارات جودة صارمة. يمكنك البدء بتصفح 'العيادات المميزة' في الصفحة الرئيسية فهي الأكثر طلباً حالياً.";
      } else if (normalizedMessage.includes("شكرا") || normalizedMessage.includes("سلام")) {
        response = "على الرحب والسعة! نحن هنا دائماً لمساعدتك في الحصول على أفضل رعاية لأسنانك. يومك سعيد!";
      } else if (normalizedMessage.includes("أنت") || normalizedMessage.includes("مين")) {
        response = "أنا المساعد الذكي الخاص بمنصة TOP CLINICS GUIDE. مهمتي مساعدتك في العثور على أفضل عيادات الأسنان في مصر بكل سهولة.";
      }

      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 w-85 overflow-hidden mb-2"
          >
            <div className="bg-gradient-to-br from-primary to-indigo-600 p-8 text-white text-right">
              <div className="flex justify-between items-center mb-4">
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all hover:rotate-90"
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <h4 className="font-black text-xl leading-tight">مساعد ذكي</h4>
                    <p className="text-xs text-white/70 font-bold">TOP CLINICS GUIDE</p>
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                    <Bot size={28} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-80 p-6 overflow-y-auto bg-slate-50/50 flex flex-col gap-4">
              {messages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`${
                    msg.isBot 
                      ? 'bg-white rounded-tr-none border-slate-100 italic self-start' 
                      : 'bg-primary text-white rounded-tl-none self-end'
                  } p-4 rounded-[1.5rem] text-sm shadow-sm max-w-[90%] text-right leading-relaxed border`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="p-4 bg-white border-t border-slate-100 flex gap-3">
              <button 
                onClick={handleSend}
                className="bg-primary text-white p-4 rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-all"
              >
                <Send size={18} />
              </button>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب استفسارك هنا..." 
                className="flex-1 bg-slate-50 rounded-2xl px-6 py-2 text-sm text-right outline-none focus:ring-2 focus:ring-primary/20 font-bold"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3">
        {/* WhatsApp Support Button */}
        <motion.a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-200"
        >
          <MessageCircle size={32} />
        </motion.a>

        {/* AI Chatbot Trigger */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          className={`${isOpen ? 'bg-slate-900' : 'bg-primary'} text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 transition-all duration-500`}
        >
          {isOpen ? <X size={32} /> : <Bot size={32} />}
        </motion.button>
      </div>
    </div>
  );
}
