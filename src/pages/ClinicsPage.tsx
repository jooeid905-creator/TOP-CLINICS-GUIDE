
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, SlidersHorizontal, Star, CreditCard, Navigation } from 'lucide-react';
import { apiService } from '../services/api';
import { Clinic } from '../types';
import ClinicCard from '../components/ui/ClinicCard';
import { ClinicSkeleton } from '../components/ui/Skeleton';
import SEO from '../components/layout/SEO';

type SortOption = 'default' | 'rating' | 'price' | 'distance';

export default function ClinicsPage() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('الكل');
  const [selectedSpecialty, setSelectedSpecialty] = useState('الكل');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const specialties = ['الكل', 'زراعة الأسنان', 'تقويم الأسنان', 'تجميل الأسنان', 'أسنان أطفال', 'علاج الجذور'];

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const data = await apiService.getClinics();
        setClinics(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClinics();
  }, []);

  const handleDistanceSort = () => {
    if (!userLocation) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude
            });
            setSortBy('distance');
          },
          (error) => {
            console.error("Error getting location:", error);
            alert("يرجى تفعيل صلاحيات الموقع لتفعيل ميزة الترتيب حسب المسافة.");
          }
        );
      } else {
        alert("متصفحك لا يدعم خاصية تحديد الموقع.");
      }
    } else {
      setSortBy('distance');
    }
  };

  const areas = useMemo(() => {
    const allAreas = clinics.map(c => c.data?.area).filter(Boolean);
    return ['الكل', ...Array.from(new Set(allAreas))];
  }, [clinics]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const filteredAndSortedClinics = useMemo(() => {
    let result = clinics.filter(clinic => {
      const clinicName = clinic.data?.name || '';
      const clinicDesc = clinic.data?.description || '';
      const clinicArea = clinic.data?.area || '';

      const matchSearch = clinicName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          clinicDesc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchArea = selectedArea === 'الكل' || clinicArea === selectedArea;
      const matchSpecialty = selectedSpecialty === 'الكل' || 
                             clinic.services?.some(s => s.data.name.includes(selectedSpecialty));
      
      return matchSearch && matchArea && matchSpecialty;
    });

    // Sorting logic
    if (sortBy === 'rating') {
      result = [...result].sort((a, b) => (b.data?.rating || 0) - (a.data?.rating || 0));
    } else if (sortBy === 'price') {
      result = [...result].sort((a, b) => {
        const aMinPrice = a.services?.length ? Math.min(...a.services.map(s => s.data.price)) : 0;
        const bMinPrice = b.services?.length ? Math.min(...b.services.map(s => s.data.price)) : 0;
        return aMinPrice - bMinPrice;
      });
    } else if (sortBy === 'distance' && userLocation) {
      result = [...result].sort((a, b) => {
        // Fallback coordinates if not present in data (simulated for demo if needed)
        const aCoords = { lat: a.data?.lat || 30.0444, lng: a.data?.lng || 31.2357 };
        const bCoords = { lat: b.data?.lat || 30.0444, lng: b.data?.lng || 31.2357 };
        const distA = calculateDistance(userLocation.lat, userLocation.lng, aCoords.lat, aCoords.lng);
        const distB = calculateDistance(userLocation.lat, userLocation.lng, bCoords.lat, bCoords.lng);
        return distA - distB;
      });
    }

    return result;
  }, [clinics, searchQuery, selectedArea, selectedSpecialty, sortBy, userLocation]);

  return (
    <div className="py-32 space-y-20 min-h-screen">
      <SEO 
        title="استعراض العيادات" 
        description="تصفح قائمة بأفضل عيادات الأسنان المتخصصة في مصر، حسب المنطقة والخدمات الطبية." 
      />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-right space-y-6 mb-20 max-w-2xl ml-auto">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-primary font-black text-xs uppercase tracking-[0.3em]"
          >
            نخبة العيادات في مصر
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">ابدأ رحلتك نحو <br /><span className="text-primary">صحة أفضل</span></h1>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">استكشف خيارات متنوعة من العيادات في منطقتك وتواصل مع الأفضل بنقرة واحدة.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="glass p-6 rounded-[2.5rem] shadow-2xl shadow-primary/5 flex flex-col gap-8 sticky top-32 z-30 border-white/40 ring-1 ring-slate-900/5 backdrop-blur-2xl">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-grow relative group">
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={24} />
              <input
                type="text"
                placeholder="ابحث باسم العيادة، التخصص أو الخدمة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-16 pl-6 py-5 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary outline-none transition-all text-right font-bold text-lg"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 lg:w-2/5">
              <div className="relative flex-grow group">
                <MapPin className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={24} />
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full pr-16 pl-6 py-5 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:border-primary outline-none transition-all text-right font-bold text-lg appearance-none cursor-pointer"
                >
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2 whitespace-nowrap">التخصص:</div>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {specialties.map(spec => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`px-6 py-2.5 rounded-xl font-black text-xs whitespace-nowrap border-2 transition-all duration-300 ${
                      selectedSpecialty === spec 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                      : 'bg-white text-slate-600 border-slate-100 hover:border-slate-300'
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 scrollbar-none">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2 whitespace-nowrap">ترتيب حسب:</div>
              <button
                onClick={() => setSortBy('default')}
                className={`p-3 rounded-xl flex items-center gap-2 transition-all ${sortBy === 'default' ? 'bg-primary/10 text-primary ring-1 ring-primary' : 'bg-slate-50 text-slate-500'}`}
              >
                <SlidersHorizontal size={16} />
                <span className="text-xs font-bold">الأحدث</span>
              </button>
              <button
                onClick={() => setSortBy('rating')}
                className={`p-3 rounded-xl flex items-center gap-2 transition-all ${sortBy === 'rating' ? 'bg-primary/10 text-primary ring-1 ring-primary' : 'bg-slate-50 text-slate-500'}`}
              >
                <Star size={16} />
                <span className="text-xs font-bold">الأعلى تقييماً</span>
              </button>
              <button
                onClick={() => setSortBy('price')}
                className={`p-3 rounded-xl flex items-center gap-2 transition-all ${sortBy === 'price' ? 'bg-primary/10 text-primary ring-1 ring-primary' : 'bg-slate-50 text-slate-500'}`}
              >
                <CreditCard size={16} />
                <span className="text-xs font-bold">الأقل سعراً</span>
              </button>
              <button
                onClick={handleDistanceSort}
                className={`p-3 rounded-xl flex items-center gap-2 transition-all ${sortBy === 'distance' ? 'bg-primary/10 text-primary ring-1 ring-primary' : 'bg-slate-50 text-slate-500'}`}
              >
                <Navigation size={16} />
                <span className="text-xs font-bold">الأقرب لي</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => <ClinicSkeleton key={i} />)}
          </div>
        ) : filteredAndSortedClinics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredAndSortedClinics.map((clinic) => (
                <motion.div
                  key={clinic.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ClinicCard clinic={clinic} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-24 space-y-6">
            <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Search size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">لا توجد عيادات مطابقة</h3>
              <p className="text-slate-500">جرب البحث بكلمات أخرى أو تغيير منطقة البحث.</p>
            </div>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedArea('الكل'); setSortBy('default'); }}
              className="text-primary font-bold underline"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
