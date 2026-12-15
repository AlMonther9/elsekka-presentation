import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  EyeOff,
  Eye,
  Car,
  Bus,
  Phone,
  Languages,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function TrustSafetyScreen() {
  const { isAr, toggleLang, setFreePlay, setPhoneScreen } = useApp();
  const [bookedPreview, setBookedPreview] = useState(false);

  const go = (screen) => {
    setFreePlay(true);
    setPhoneScreen(screen);
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      <div className="svnu-hero-bg svnu-hero-dots text-white px-4 py-3.5">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[#d6ae47] text-[#1f2933] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-bold">
              {isAr ? 'أمانك وثقتك أولاً' : 'Built for Peace of Mind'}
            </h2>
            <p className="text-[10px] text-[#d6ae47]">
              {isAr ? 'للطلاب.. لأولياء الأمور.. وللجامعة' : 'For students, parents & university life'}
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        {/* Verified Driver Card */}
        <div className="bg-white rounded-xl border border-emerald-200 p-3 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-gray-900">
              {isAr ? 'كل سائق معتمد وموثّق' : 'Every Driver Is Checked First'}
            </p>
            <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              {isAr ? 'موثّق ✓' : 'Verified ✓'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center">
            {[
              { ar: 'الهوية ✓', en: 'ID Checked' },
              { ar: 'الرخصة ✓', en: 'Valid License' },
              { ar: 'السيارة ✓', en: 'Car Papers' },
            ].map((item) => (
              <div
                key={item.en}
                className="rounded-lg bg-emerald-50/80 border border-emerald-100 py-1.5 px-1 text-[10px] font-bold text-emerald-900 flex items-center justify-center gap-0.5"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{isAr ? item.ar : item.en}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Phone Privacy Preview */}
        <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              {bookedPreview ? (
                <Eye className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              )}
              {isAr ? 'رقمك في أمان تام' : 'Your Phone Stays Private'}
            </span>
            <Phone className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
          </div>

          <div className="rounded-lg bg-[#f4f5f7] px-2.5 py-2 flex items-center justify-between text-[11px]">
            <span className="text-gray-600 font-semibold">
              {bookedPreview
                ? isAr
                  ? 'بعد ما تختار سائقك:'
                  : 'Once you pick a driver:'
                : isAr
                ? 'أثناء البحث:'
                : 'While browsing offers:'}
            </span>
            <span className="font-mono font-bold text-gray-900" dir="ltr">
              {bookedPreview ? '0109 842 1190' : '0109 ••• ••90'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setBookedPreview((v) => !v)}
            className="w-full py-1.5 rounded-lg bg-[#886717]/10 hover:bg-[#886717] text-[#886717] hover:text-white text-[10px] font-bold transition-colors"
          >
            {bookedPreview
              ? isAr
                ? 'شوف شكله قبل تأكيد الرحلة'
                : 'See how it looks before booking'
              : isAr
              ? 'جرّب تأكيد الرحلة'
              : 'Tap to see after you confirm a ride'}
          </button>
        </div>

        {/* Language Toggle */}
        <div className="bg-white rounded-xl border border-gray-200 px-3 py-2 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#886717]" aria-hidden="true" />
            <span className="text-[11px] font-bold text-gray-900">
              {isAr ? 'متاح بالعربي والإنجليزي' : 'Works in Arabic & English'}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="px-2.5 py-1 rounded-lg bg-[#886717] text-white text-[10px] font-bold"
          >
            {isAr ? 'English' : 'العربية'}
          </button>
        </div>

        {/* Quick Try Any Flow */}
        <div className="svnu-dark-card rounded-xl p-2.5 text-white space-y-2">
          <p className="text-[10px] font-bold text-[#d6ae47]">
            {isAr ? 'جرّب التطبيق بنفسك الآن:' : 'Try any part of the app live:'}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => go('pass-private')}
              className="py-1.5 rounded-lg bg-[#d6ae47] text-[#1f2933] text-[10px] font-extrabold flex items-center justify-center gap-1"
            >
              <Car className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'ملاكي' : 'Private Car'}</span>
            </button>
            <button
              type="button"
              onClick={() => go('pass-public')}
              className="py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <Bus className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'ميكروباص' : 'Microbus'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

