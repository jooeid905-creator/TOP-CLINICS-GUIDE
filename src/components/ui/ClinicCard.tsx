
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowLeft } from 'lucide-react';
import { Clinic } from '../../types';
import { motion } from 'motion/react';

interface ClinicCardProps {
  clinic: Clinic;
}

const ClinicCard: React.FC<ClinicCardProps> = ({ clinic }) => {
  const { name, description, area, image_url } = clinic.data || {};

  // Mock average rating for now as it's not in the main Clinic data object directly from first API call
  const rating = 4.8; 

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      className="card-premium h-full group"
    >
      <div className="relative h-56 overflow-hidden rounded-t-[1.5rem]">
        <img
          src={image_url || 'https://images.unsplash.com/photo-1629124403164-3e9a7e6e5a5c?auto=format&fit=crop&q=80&w=800'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center space-x-1 space-x-reverse text-sm font-black text-slate-900 shadow-xl">
          <Star size={14} className="text-secondary fill-secondary" />
          <span>{rating}</span>
        </div>
        <div className="absolute bottom-4 left-4 glass px-3 py-1 px-4 rounded-xl text-primary font-bold text-xs">
          مميزة
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center space-x-2 space-x-reverse text-primary font-black text-[10px] mb-3 uppercase tracking-[0.1em]">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>{area}</span>
        </div>
        
        <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors leading-tight">
          {name}
        </h3>
        
        <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed opacity-80 font-medium">
          {description}
        </p>

        <div className="mt-auto pt-6 border-t border-slate-50 border-dotted">
          <Link
            to={`/clinic/${clinic.id}`}
            className="w-full flex items-center justify-between group/btn bg-slate-50 hover:bg-primary text-slate-900 hover:text-white px-6 py-4 rounded-2xl transition-all duration-300 font-bold overflow-hidden relative"
          >
            <span className="z-10">استكشف الخدمات</span>
            <ArrowLeft size={18} className="translate-x-0 group-hover/btn:-translate-x-2 transition-transform duration-300 z-10" />
            <div className="absolute inset-0 bg-primary opacity-0 group-hover/btn:opacity-100 transition-opacity" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ClinicCard;
