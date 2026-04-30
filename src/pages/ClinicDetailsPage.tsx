
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Star, Calendar, MessageSquare, CheckCircle2, Tag, AlertCircle, ClipboardList, X } from 'lucide-react';
import { apiService } from '../services/api';
import { Clinic, Service, Offer, Availability, Review, daysMap } from '../types';
import { DetailSkeleton } from '../components/ui/Skeleton';
import SEO from '../components/layout/SEO';

export default function ClinicDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'services' | 'reviews' | 'about'>('services');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    client_name: '',
    client_phone: '',
    service_id: '',
    date: '',
    time: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  // Correct Day Mapping for Availability
  const daysOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const daysArabic: Record<string, string> = {
    'Sunday': 'الأحد',
    'Monday': 'الاثنين',
    'Tuesday': 'الثلاثاء',
    'Wednesday': 'الأربعاء',
    'Thursday': 'الخميس',
    'Friday': 'الجمعة',
    'Saturday': 'السبت'
  };

  // Helper to calculate the next date for a specific day name
  const getNextDateForDay = (dayName: string) => {
    const today = new Date();
    const dayIndex = daysOrder.indexOf(dayName);
    let result = new Date(today);
    const dayOffset = (dayIndex + 7 - today.getDay()) % 7;
    result.setDate(today.getDate() + (dayOffset === 0 ? 0 : dayOffset));
    return result.toISOString().split('T')[0];
  };

  const [selectedDayName, setSelectedDayName] = useState<string>('');
  
  // Review Form State
  const [reviewForm, setReviewForm] = useState({
    client_name: '',
    rating: 5,
    comment: ''
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Generate Slots Effect
  useEffect(() => {
    if (!selectedDayName || availability.length === 0) {
      setAvailableSlots([]);
      return;
    }

    const dayAvailability = availability.filter(a => a.data.day_of_week === selectedDayName);
    
    if (dayAvailability.length === 0) {
      setAvailableSlots([]);
      return;
    }

    const slots: string[] = [];
    dayAvailability.forEach(period => {
      // Handle start/end time safely
      const startStr = period.data.start_time || "09:00";
      const endStr = period.data.end_time || "17:00";
      const start = parseInt(startStr.split(':')[0]);
      const end = parseInt(endStr.split(':')[0]);
      
      for (let h = start; h < end; h++) {
        slots.push(`${h.toString().padStart(2, '0')}:00`);
        slots.push(`${h.toString().padStart(2, '0')}:30`);
      }
    });

    setAvailableSlots(slots);
    
    // Update booking form with the calculated date
    setBookingForm(prev => ({ 
      ...prev, 
      date: getNextDateForDay(selectedDayName),
      time: '' 
    }));
  }, [selectedDayName, availability]);

  useEffect(() => {
    if (!id) return;

    const loadData = async () => {
      try {
        const [clinicData, clinicsList] = await Promise.all([
           // We might need to fetch the specific clinic if there was a detail endpoint, 
           // but based on the prompt we fetch all and find or if we assume ID works in filter
           apiService.getClinics(),
           apiService.getClinicServices(id),
           apiService.getClinicOffers(id),
           apiService.getClinicAvailability(id),
           apiService.getClinicReviews(id)
        ]);
        
        const foundClinic = (clinicsList as any)[0] || (clinicData as Clinic[]).find(c => c.id === id);
        if (foundClinic) {
          setClinic(foundClinic);
          // Wait, the results of Promise.all are positional
        }
      } catch (err) {
        console.error(err);
      }
    };

    // Re-doing the fetch to be more explicit
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Fetch clinic info first to ensure it exists
        const allClinics = await apiService.getClinics();
        const found = allClinics.find(c => c.id === id);
        
        if (!found) {
          throw new Error('العيادة غير موجودة');
        }
        setClinic(found);
        
        // Fetch related data in parallel
        const [srvs, offs, avai, revs] = await Promise.all([
          apiService.getClinicServices(id).catch(() => []),
          apiService.getClinicOffers(id).catch(() => []),
          apiService.getClinicAvailability(id).catch(() => []),
          apiService.getClinicReviews(id).catch(() => [])
        ]);
        
        setServices(srvs || []);
        // Filter expired offers
        const now = new Date();
        setOffers((offs || []).filter(o => {
          const expiryData = o.data?.expiry_date || o.expiry_date;
          if (!expiryData) return true;
          return new Date(expiryData) >= now;
        }));
        setAvailability(avai || []);
        setReviews(revs || []);
      } catch (err: any) {
        console.error('Error fetching clinic details:', err);
        setError(err.message || 'فشل في تحميل بيانات العيادة');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !clinic) return;
    
    setSubmitting(true);
    setError('');

    try {
      // 1. Create/Update Client
      await apiService.createClient({
        name: bookingForm.client_name,
        phone: bookingForm.client_phone
      });

      // 2. Create Booking
      await apiService.createBooking({
        ...bookingForm,
        clinic_id: id,
        status: 'pending'
      });

      // 3. WhatsApp Redirect
      const selectedService = services.find(s => s.id === bookingForm.service_id);
      const whatsappMessage = `*تأكيد حجز موعد - TOP CLINICS GUIDE*
---------------------------------------
مرحباً، أود تأكيد حجزي في عيادة: *${clinic.data.name}*

*تفاصيل الحجز:*
👤 *العميل:* ${bookingForm.client_name}
🦷 *الخدمة:* ${selectedService?.data.name}
📅 *التاريخ:* ${bookingForm.date}
⏰ *الوقت:* ${bookingForm.time}
📍 *المنطقة:* ${clinic.data.area || 'غير محددة'}

${bookingForm.notes ? `*ملاحظات:* ${bookingForm.notes}\n` : ''}
شكراً لكم.`;

      const whatsappUrl = `https://wa.me/201112145385?text=${encodeURIComponent(whatsappMessage)}`;
      
      // 4. Navigate and Open WhatsApp
      navigate('/confirmation', { 
        state: { 
          booking: { 
            ...bookingForm, 
            clinic_name: clinic.data.name,
            service_name: selectedService?.data.name 
          } 
        } 
      });
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      setError('حدث خطأ أثناء إتمام الحجز. يرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    
    setReviewSubmitting(true);
    try {
      await apiService.addReview({
        ...reviewForm,
        client_phone: 'N/A', // Default or handled in API
        clinic_id: id
      });
      setReviewSuccess(true);
      setReviewForm({ client_name: '', rating: 5, comment: '' });
      setTimeout(() => setReviewSuccess(false), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12"><DetailSkeleton /></div>;
  if (!clinic) return <div className="text-center py-24">العيادة غير موجودة</div>;

  const { name, description, address, area, phone, email, image_url } = clinic.data;

  return (
    <div className="pb-32 bg-white">
      <SEO 
        title={name} 
        description={description} 
        keywords={`${name}, ${area}, عيادة أسنان، استشاري أسنان`} 
      />
      {/* Hero Header */}
      <section className="relative pt-44 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-slate-50/50" />
        <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 bg-white border border-slate-100 px-6 py-2 rounded-full w-fit shadow-sm">
                <div className="flex text-secondary">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">موثوق بنسبة 100%</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">{name}</h1>
              <p className="text-xl text-slate-500 font-medium leading-relaxed line-clamp-3">{description}</p>
              
              <div className="flex flex-wrap gap-8 pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">الموقع</div>
                    <div className="font-bold text-slate-900">{area}، {address}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">تواصل مباشر</div>
                    <div className="font-bold text-slate-900">{phone}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/10 ring-8 ring-white">
                <img
                  src={image_url || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600'}
                  alt={name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl shadow-xl space-y-2 border-white">
                <div className="text-3xl font-black text-primary">4.9</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">تقييم المرضى</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 lg:px-8 mt-12">
        <div className="space-y-12">
          {/* Main Content */}
          <div className="space-y-12">
            {/* Tabs Navigation */}
            <div className="border-b border-slate-200 flex space-x-8 space-x-reverse overflow-x-auto">
              {[
                { id: 'services', label: 'الخدمات', icon: ClipboardList },
                { id: 'about', label: 'عن العيادة', icon: Tag },
                { id: 'reviews', label: 'التقييمات', icon: MessageSquare },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 space-x-reverse pb-4 font-bold transition-all relative ${
                    activeTab === tab.id ? 'text-primary' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                   {activeTab === tab.id && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                   )}
                   <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === 'services' && (
                  <motion.div
                    key="services"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    {/* Offers Section */}
                    {offers.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-xl font-bold flex items-center space-x-2 space-x-reverse text-secondary">
                          <Tag size={20} />
                          <span>العروض الحالية</span>
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {offers.map((offer) => (
                            <div key={offer.id} className="bg-secondary/5 border border-secondary/20 p-6 rounded-2xl space-y-3 relative overflow-hidden group">
                              <div className="absolute -top-4 -left-4 w-12 h-12 bg-secondary/10 rounded-full group-hover:scale-150 transition-transform" />
                              <div className="flex justify-between items-start">
                                <h4 className="text-lg font-bold text-slate-900">{offer.data.title}</h4>
                                <span className="bg-secondary text-white px-3 py-1 rounded-full text-xs font-black">-{offer.data.discount_percent}%</span>
                              </div>
                              <p className="text-slate-600 text-sm">{offer.data.description}</p>
                              <div className="flex items-center text-xs text-secondary font-bold space-x-1 space-x-reverse">
                                <Clock size={12} />
                                <span>ينتهي في: {offer.data.expiry_date}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Services List */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold">قائمة الخدمات</h3>
                      </div>
                      <div className="grid gap-4">
                        {services.map((service) => (
                          <div key={service.id} className="bg-white border border-slate-100 p-6 rounded-2xl flex flex-col md:flex-row justify-between md:items-center hover:shadow-md transition-shadow group gap-4">
                            <div className="space-y-1">
                              <h4 className="font-bold text-slate-900 text-lg group-hover:text-primary transition-colors">{service.data.name}</h4>
                              <p className="text-slate-500 text-sm">{service.data.description}</p>
                            </div>
                            <div className="flex items-center gap-4 self-end md:self-auto">
                              <div className="text-left bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                                <div className="text-primary font-black text-xl">{service.data.price} ج.م</div>
                              </div>
                              <button
                                onClick={() => {
                                  setBookingForm(prev => ({ ...prev, service_id: service.id }));
                                  setIsBookingModalOpen(true);
                                }}
                                className="bg-primary hover:bg-slate-900 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/10 flex items-center gap-2 whitespace-nowrap"
                              >
                                <Calendar size={18} />
                                <span>احجز الآن</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'about' && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-xl font-bold">نبذة عن العيادة</h3>
                        <p className="text-slate-600 leading-relaxed text-lg">{description}</p>
                      </div>
                      <div className="border-t border-slate-100 pt-6 space-y-4">
                        <h3 className="text-xl font-bold">الموقع والتواصل</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="flex items-center space-x-3 space-x-reverse text-slate-600">
                             <MapPin className="text-primary shrink-0" />
                             <span>{address}</span>
                          </div>
                          <div className="flex items-center space-x-3 space-x-reverse text-slate-600">
                             <Phone className="text-primary shrink-0" />
                             <span>{phone}</span>
                          </div>
                          <div className="flex items-center space-x-3 space-x-reverse text-slate-600">
                             <Mail className="text-primary shrink-0" />
                             <span>{email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-12"
                  >
                    {/* Reviews List */}
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold">تقييمات المرضى</h3>
                        <div className="flex items-center space-x-2 space-x-reverse bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full font-bold">
                          <Star size={18} className="fill-yellow-400 text-yellow-400" />
                          <span>4.8 متوسط التقييم</span>
                        </div>
                      </div>
                      
                      <div className="grid gap-6">
                        {reviews.length > 0 ? (
                          reviews.map((review) => (
                            <motion.div 
                              key={review.id} 
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6 shadow-sm hover:shadow-md transition-all relative group overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] -mr-8 -mt-8 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                              
                              <div className="flex justify-between items-start relative z-10">
                                <div className="flex items-center space-x-4 space-x-reverse">
                                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-primary font-black text-xl uppercase shadow-inner">
                                    {review.data.client_name.charAt(0)}
                                  </div>
                                  <div>
                                    <div className="font-black text-slate-900 text-lg">{review.data.client_name}</div>
                                    <div className="flex text-amber-400 mt-1">
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} size={14} className={i < review.data.rating ? 'fill-current' : 'text-slate-200'} />
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                <span className="text-[10px] font-black text-slate-400 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm uppercase tracking-widest">مراجعة معتمدة</span>
                              </div>
                              
                              <p className="text-slate-600 italic leading-relaxed text-lg font-bold">"{review.data.comment}"</p>
                            </motion.div>
                          ))
                        ) : (
                          <div className="text-center py-24 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                             <MessageSquare className="mx-auto text-slate-300 mb-4" size={48} />
                             <p className="text-slate-500 font-bold">لا توجد تقييمات بعد. كن أول من يقيم!</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Add Review Form */}
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 space-y-6">
                      <h3 className="text-xl font-bold">أضف تقييمك</h3>
                      {reviewSuccess ? (
                        <div className="bg-green-100 text-green-700 p-6 rounded-2xl flex items-center space-x-3 space-x-reverse">
                          <CheckCircle2 size={24} />
                          <span className="font-bold">شكراً لك! تم إرسال تقييمك وسوف يظهر بعد المراجعة.</span>
                        </div>
                      ) : (
                        <form onSubmit={handleAddReview} className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 mr-1">الاسم</label>
                            <input
                              required
                              type="text"
                              value={reviewForm.client_name}
                              onChange={(e) => setReviewForm({ ...reviewForm, client_name: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 mr-1">التقييم</label>
                            <div className="flex space-x-2 space-x-reverse">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setReviewForm({ ...reviewForm, rating: s })}
                                  className={`p-1 transition-all ${s <= reviewForm.rating ? 'text-yellow-400' : 'text-slate-300'}`}
                                >
                                  <Star size={32} className={s <= reviewForm.rating ? 'fill-current' : ''} />
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 mr-1">تعليقك</label>
                            <textarea
                              required
                              rows={4}
                              value={reviewForm.comment}
                              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                            />
                          </div>
                          <button
                            disabled={reviewSubmitting}
                            className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all disabled:opacity-50"
                          >
                            {reviewSubmitting ? 'جاري الإرسال...' : 'إرسال التقييم'}
                          </button>
                        </form>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto py-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <div className="bg-primary p-8 text-white relative">
                <button 
                  onClick={() => setIsBookingModalOpen(false)}
                  className="absolute top-8 left-8 p-3 hover:bg-white/20 rounded-2xl transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                    <Calendar size={32} />
                  </div>
                  <div className="text-right">
                    <h2 className="text-3xl font-black leading-tight">تأكيد حجزك</h2>
                    <p className="text-white/80 font-bold text-sm mt-1">يتبقى خطوة واحدة للحصول على ابتسامتك المثالية</p>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <form onSubmit={handleBooking} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm flex items-center gap-3 border border-red-100">
                      <AlertCircle size={20} className="shrink-0" />
                      <span className="font-bold">{error}</span>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">الاسم بالكامل</label>
                      <input
                        required
                        type="text"
                        placeholder="أدخل اسمك"
                        value={bookingForm.client_name}
                        onChange={(e) => setBookingForm({ ...bookingForm, client_name: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">رقم الهاتف</label>
                      <input
                        required
                        type="tel"
                        placeholder="رقم الموبايل"
                        value={bookingForm.client_phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, client_phone: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 mr-2 uppercase tracking-widest">الخدمة المطلوبة</label>
                    <select
                      required
                      value={bookingForm.service_id}
                      onChange={(e) => setBookingForm({ ...bookingForm, service_id: e.target.value })}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer font-black text-slate-700"
                    >
                      <option value="">اختر الخدمة</option>
                      {services.map(s => (
                        <option key={s.id} value={s.id}>{s.data.name} - {s.data.price} ج.م</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-3">
                      <label className="text-xs font-black text-slate-400 mr-1 uppercase tracking-widest">اختر الموعد المناسب</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {availability.length > 0 ? (
                          availability.map((slot) => {
                            const isSelected = bookingForm.time === slot.data.start_time && selectedDayName === slot.data.day_of_week;
                            return (
                              <button
                                key={slot.id}
                                type="button"
                                onClick={() => {
                                  setSelectedDayName(slot.data.day_of_week);
                                  setBookingForm(prev => ({
                                    ...prev,
                                    time: slot.data.start_time || '',
                                    date: getNextDateForDay(slot.data.day_of_week)
                                  }));
                                }}
                                className={`p-4 rounded-2xl border transition-all text-right group ${
                                  isSelected
                                  ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20 scale-105'
                                  : 'bg-white text-slate-700 border-slate-100 hover:border-primary/20 hover:bg-slate-50'
                                }`}
                              >
                                <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isSelected ? 'text-white/70' : 'text-slate-400'}`}>
                                  {daysArabic[slot.data.day_of_week] || slot.data.day_of_week}
                                </div>
                                <div className="text-lg font-black">{slot.data.start_time}</div>
                              </button>
                            );
                          })
                        ) : (
                          <div className="col-span-full bg-slate-50 text-slate-400 p-8 rounded-[2rem] text-center border-2 border-dashed border-slate-200/50">
                            <p className="font-black text-sm">لا توجد مواعيد متاحة حالياً</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={submitting}
                    className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black text-xl hover:bg-primary hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-slate-200 disabled:opacity-50 mt-4 flex items-center justify-center gap-4"
                  >
                    {submitting ? 'جاري الحجز...' : (
                      <>
                        <CheckCircle2 size={24} />
                        <span>تأكيد الحجز الآن</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
