"use client";

import { useId, useState } from 'react';
import { Calendar, Clock, Users, MapPin, Briefcase, Navigation, Car } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { trackLead, WHATSAPP_NUMBER } from '@/lib/leads';

interface BookingFormProps {
  dark?: boolean;
  /** Two-column layout for narrow containers (e.g. a sidebar next to page content). */
  compact?: boolean;
  title?: string;
}

export default function BookingForm({ dark = false, compact = false, title = "General Inquiry" }: BookingFormProps) {
  const [formData, setFormData] = useState({
    pickup: '', drop: '', date: '', time: '', passengers: '5', luggage: '1', vehicle: 'GMC Yukon XL'
  });

  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  // Block past dates. Set when the field is used (not at render) because pages are pre-rendered
  // at build time, when "today" would be the build date. Uses the visitor's local date.
  const setMinToToday = (e: React.FocusEvent<HTMLInputElement> | React.PointerEvent<HTMLInputElement>) => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    e.currentTarget.min = d.toISOString().slice(0, 10);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*BOOKING REQUEST: ${title.toUpperCase()}*\n\n` + 
      `📍 *Pickup:* ${formData.pickup}\n` +
      `🏁 *Destination:* ${formData.drop}\n` +
      `📅 *Date:* ${formData.date}\n` +
      `🕒 *Time:* ${formData.time}\n` +
      `👥 *Passengers:* ${formData.passengers}\n` +
      `🧳 *Luggage:* ${formData.luggage} bags\n` +
      `🚗 *Vehicle:* ${formData.vehicle}\n\n` +
      `_Please provide a quote for this journey._`;
    
    trackLead('booking_form', `${title}: ${formData.pickup} → ${formData.drop}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const inputClass = dark
    ? "w-full pl-11 pr-4 py-4 bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl text-sm focus:border-[#C49A6C] focus:outline-none transition-colors"
    : "w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl text-sm focus:border-[#701D45] focus:outline-none transition-colors";

  const labelClass = `text-[10px] font-black uppercase tracking-[0.2em] block mb-2 ${dark ? 'text-slate-400' : 'text-slate-500'}`;
  const iconClass = `absolute left-4 top-1/2 -translate-y-1/2 ${dark ? 'text-slate-500' : 'text-slate-300'}`;

  const vehiclesList = [
    "GMC Yukon XL", "Mercedes S-Class", "Cadillac Escalade", "BMW 7 Series", 
    "Genesis G80", "Ford Taurus", "Mercedes Vito", "Mercedes Sprinter", "Luxurious Bus"
  ];

  return (
    <form onSubmit={handleSubmit}>
      <div className={`grid grid-cols-1 gap-5 mb-5 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        <div>
          <label htmlFor={fid('pickup')} className={labelClass}>Pickup Location</label>
          <div className="relative">
            <MapPin className={iconClass} size={16} />
            <input type="text" id={fid('pickup')} name="pickup" required placeholder="City, hotel, or address" className={inputClass} onChange={handleChange} />
          </div>
        </div>
        <div>
          <label htmlFor={fid('drop')} className={labelClass}>Destination</label>
          <div className="relative">
            <Navigation className={iconClass} size={16} />
            <input type="text" id={fid('drop')} name="drop" required placeholder="City, hotel, or address" className={inputClass} onChange={handleChange} />
          </div>
        </div>
        <div>
          <label htmlFor={fid('vehicle')} className={labelClass}>Preferred Vehicle</label>
          <div className="relative">
            <Car className={iconClass} size={16} />
            <select id={fid('vehicle')} name="vehicle" value={formData.vehicle} className={`${inputClass} appearance-none cursor-pointer`} onChange={handleChange}>
              {vehiclesList.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 ${compact ? '' : 'md:grid-cols-4'}`}>
        <div>
          <label htmlFor={fid('date')} className={labelClass}>Date</label>
          <div className="relative">
            <Calendar className={iconClass} size={16} />
            <input type="date" id={fid('date')} name="date" required onFocus={setMinToToday} onPointerDown={setMinToToday} className={inputClass} onChange={handleChange} />
          </div>
        </div>
        <div>
          <label htmlFor={fid('time')} className={labelClass}>Time</label>
          <div className="relative">
            <Clock className={iconClass} size={16} />
            <input type="time" id={fid('time')} name="time" required className={inputClass} onChange={handleChange} />
          </div>
        </div>
        <div>
          <label htmlFor={fid('passengers')} className={labelClass}>Passengers</label>
          <div className="relative">
            <Users className={iconClass} size={16} />
            <select id={fid('passengers')} name="passengers" value={formData.passengers} className={`${inputClass} appearance-none cursor-pointer`} onChange={handleChange}>
              {[1,2,3,4,5,6,7,10,14,30].map(n => <option key={n} value={n}>{n} {n === 1 ? 'passenger' : 'passengers'}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor={fid('luggage')} className={labelClass}>Luggage</label>
          <div className="relative">
            <Briefcase className={iconClass} size={16} />
            <select id={fid('luggage')} name="luggage" value={formData.luggage} className={`${inputClass} appearance-none cursor-pointer`} onChange={handleChange}>
              {[1,2,3,4,5,6,7,8,15,40].map(n => <option key={n} value={n}>{n} {n === 1 ? 'bag' : 'bags'}</option>)}
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#25D366] text-white font-black text-sm rounded-xl hover:bg-[#128C7E] transition-colors shadow-lg shadow-[#25D366]/20 uppercase tracking-widest"
      >
        <WhatsAppIcon size={18} />
        Get Quote Instantly
      </button>
    </form>
  );
}
