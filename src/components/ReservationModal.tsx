import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Sparkles, CheckCircle2, MapPin, Coffee, Utensils } from 'lucide-react';
import { CafeConfig } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: CafeConfig;
}

export default function ReservationModal({ isOpen, onClose, config }: ReservationModalProps) {
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [date, setDate] = useState('Today');
  const [time, setTime] = useState('15:30 — Golden Hour');
  const [guests, setGuests] = useState(2);
  const [seatingZone, setSeatingZone] = useState('Sunlit Solarium');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const timeOptions = [
    '08:30 — Morning Silence',
    '10:30 — Breakfast & Brews',
    '13:00 — Artisan Lunch',
    '15:30 — Golden Hour',
    '18:30 — Twilight Pour',
    '20:30 — Nocturne & Dessert',
  ];

  const seatingOptions = [
    { name: 'Sunlit Solarium', desc: 'Fluted glass, abundant natural morning & afternoon light' },
    { name: 'Oak Library & Banquettes', desc: 'Deep leather cushions, acoustically tuned for conversation' },
    { name: 'Espresso Brew Bar', desc: 'Front-row view of single-origin extractions & barista craft' },
    { name: 'Courtyard Garden', desc: 'Open-air patio with lush greenery and gentle evening breeze' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const generatedId = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(generatedId);
    setStep('confirmed');
  };

  const handleReset = () => {
    setStep('form');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6"
        data-lenis-prevent="true"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleReset}
          className="fixed inset-0 bg-[#0C0C0C]/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          data-lenis-prevent="true"
          className="relative z-10 w-full max-w-2xl max-h-[90vh] sm:max-h-[86vh] flex flex-col bg-[#181818] border border-white/10 text-[#F5F2ED] shadow-[0_25px_60px_rgba(0,0,0,0.9)] rounded-2xl overflow-hidden"
        >
          {/* Top Decorative Bar (Fixed Header) */}
          <div className="shrink-0 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 border-b border-white/10 bg-[#121212]">
            <div className="flex items-center space-x-3">
              <span className="h-2 w-2 rounded-full bg-[#8B5E3C] animate-pulse" />
              <span className="font-serif-luxury text-lg sm:text-xl tracking-wider text-[#F5F2ED]">
                {config.brand.name} · TABLE RESERVATION
              </span>
            </div>

            <button
              onClick={handleReset}
              className="p-2 rounded-full text-[#A39F99] hover:text-[#F5F2ED] hover:bg-white/10 transition-colors"
              aria-label="Close Reservation Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 'form' ? (
            <div 
              data-lenis-prevent="true"
              className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 touch-pan-y"
            >
              <form onSubmit={handleSubmit} className="space-y-6 pb-6">
                {/* Introduction Note */}
                <div className="space-y-1">
                  <span className="text-[10px] font-sans-clean font-semibold tracking-[0.3em] text-[#8B5E3C] uppercase">
                    UNHURRIED HOSPITALITY
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#F5F2ED]">
                    Reserve Your Table Experience
                  </h3>
                  <p className="text-xs text-[#A39F99] font-sans-clean leading-relaxed">
                    We hold reserved tables for 15 minutes. For private salon bookings or groups larger than 8, please call the host stand directly.
                  </p>
                </div>

                {/* Step 1: Date & Time Selection */}
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-sans-clean tracking-widest text-[#8B5E3C] uppercase font-semibold">
                    1. SELECT DATE & TIME SLOT
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Today', 'Tomorrow', 'This Weekend'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDate(d)}
                        className={`py-3 px-3 rounded-lg text-xs font-sans-clean font-medium transition-all ${
                          date === d
                            ? 'bg-[#8B5E3C] text-[#0C0C0C] font-semibold shadow-md'
                            : 'bg-[#222222] text-[#A39F99] hover:text-[#F5F2ED] border border-white/5 active:bg-[#282828]'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {timeOptions.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTime(t)}
                        className={`py-3 px-3.5 rounded-lg text-left text-xs font-sans-clean transition-all flex items-center justify-between ${
                          time === t
                            ? 'bg-[#8B5E3C]/20 border border-[#8B5E3C] text-[#F5F2ED] font-medium'
                            : 'bg-[#222222] text-[#A39F99] hover:text-[#F5F2ED] border border-white/5 active:bg-[#282828]'
                        }`}
                      >
                        <span>{t}</span>
                        {time === t && <Sparkles className="w-3.5 h-3.5 text-[#8B5E3C] shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Guest Count */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <label className="block text-xs font-sans-clean tracking-widest text-[#8B5E3C] uppercase font-semibold">
                    2. PARTY SIZE
                  </label>
                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                    {[1, 2, 3, 4, 5, 6, 8].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className={`py-3 rounded-lg text-xs font-sans-clean font-medium transition-all text-center ${
                          guests === num
                            ? 'bg-[#8B5E3C] text-[#0C0C0C] font-bold shadow-md'
                            : 'bg-[#222222] text-[#A39F99] hover:text-[#F5F2ED] border border-white/5 active:bg-[#282828]'
                        }`}
                      >
                        {num}{num === 8 ? '+' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Seating Preference */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <label className="block text-xs font-sans-clean tracking-widest text-[#8B5E3C] uppercase font-semibold">
                    3. SEATING ZONE PREFERENCE
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {seatingOptions.map((zone) => (
                      <button
                        key={zone.name}
                        type="button"
                        onClick={() => setSeatingZone(zone.name)}
                        className={`p-3.5 rounded-lg text-left transition-all ${
                          seatingZone === zone.name
                            ? 'bg-[#8B5E3C]/15 border border-[#8B5E3C]'
                            : 'bg-[#222222] border border-white/5 hover:border-white/20 active:bg-[#282828]'
                        }`}
                      >
                        <span className={`block text-xs font-serif-luxury font-medium ${seatingZone === zone.name ? 'text-[#8B5E3C]' : 'text-[#F5F2ED]'}`}>
                          {zone.name}
                        </span>
                        <span className="block text-[11px] text-[#A39F99] font-sans-clean font-light mt-1 leading-normal">
                          {zone.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 4: Contact Details */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <label className="block text-xs font-sans-clean tracking-widest text-[#8B5E3C] uppercase font-semibold">
                    4. GUEST DETAILS
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name *"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F2ED] placeholder-[#706B66] focus:outline-none focus:border-[#8B5E3C]"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Mobile Number (+91) *"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F2ED] placeholder-[#706B66] focus:outline-none focus:border-[#8B5E3C]"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Special requests or dietary preferences (optional)"
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full bg-[#222222] border border-white/10 rounded-lg px-4 py-3 text-xs text-[#F5F2ED] placeholder-[#706B66] focus:outline-none focus:border-[#8B5E3C]"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4 pb-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#8B5E3C] hover:bg-[#A6734B] active:scale-[0.98] text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.25em] text-xs rounded-full shadow-[0_4px_20px_rgba(139,94,60,0.35)] transition-all cursor-pointer"
                  >
                    CONFIRM RESERVATION
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Confirmation Screen */
            <div 
              data-lenis-prevent="true"
              className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-12 text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="w-16 h-16 rounded-full bg-[#8B5E3C]/20 border border-[#8B5E3C] mx-auto flex items-center justify-center text-[#8B5E3C]"
              >
                <CheckCircle2 className="w-8 h-8" />
              </motion.div>

              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest text-[#8B5E3C] uppercase">
                  RESERVATION CONFIRMED · {bookingRef}
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-4xl text-[#F5F2ED]">
                  We look forward to hosting you, {fullName || 'Honored Guest'}.
                </h3>
              </div>

              {/* Summary Card */}
              <div className="bg-[#222222] border border-white/10 p-5 sm:p-6 rounded-xl text-left space-y-3 text-xs font-sans-clean">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#A39F99]">Date & Slot:</span>
                  <span className="font-medium text-[#F5F2ED]">{date} · {time}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#A39F99]">Party Size:</span>
                  <span className="font-medium text-[#F5F2ED]">{guests} Guests</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#A39F99]">Seating Zone:</span>
                  <span className="font-medium text-[#8B5E3C]">{seatingZone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A39F99]">Location:</span>
                  <span className="font-medium text-[#F5F2ED]">{config.contact.address.line1}, {config.contact.address.city}</span>
                </div>
              </div>

              <p className="text-xs text-[#A39F99] font-sans-clean">
                A confirmation SMS has been prepared for {phone || config.contact.phone}. Please arrive within 15 minutes of your booking time.
              </p>

              <button
                onClick={handleReset}
                className="w-full py-4 bg-[#8B5E3C] text-[#0C0C0C] font-sans-clean font-semibold tracking-[0.2em] text-xs rounded-full shadow-md active:scale-95 transition-all"
              >
                RETURN TO EXPLORING
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
