import React from 'react';
import { Car, Bus, ArrowRight, ArrowLeft, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import QenaMap from '../QenaMap.jsx';

export default function ModePickerScreen() {
  const { isAr, setFreePlay, setPhoneScreen } = useApp();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const go = (screen) => {
    setFreePlay(true);
    setPhoneScreen(screen);
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      <div className="svnu-hero-subtle text-white px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold text-[#d6ae47]">على السكة — Al-Sekka</p>
          <h2 className="text-xs font-bold">
            {isAr ? 'رايح فين النهارده؟' : 'Where are you heading today?'}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-gray-200">
          <MapPin className="w-3 h-3 text-[#d6ae47]" aria-hidden="true" />
          {isAr ? 'قنا' : 'Qena'}
        </span>
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        <QenaMap mode="passenger" compact pickupId="elsaa" destinationId="svnu" />

        <p className="text-[11px] font-bold text-gray-600 px-0.5">
          {isAr ? 'اختار الطريقة اللي تناسب مشوارك:' : 'Pick the ride that fits your moment:'}
        </p>

        {/* Option 1: Private Car */}
        <button
          type="button"
          onClick={() => go('pass-private')}
          className="w-full svnu-warm-card rounded-xl border-2 border-[#886717]/40 hover:border-[#886717] p-3 text-start shadow-sm transition-all flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#886717] text-white flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-gray-900">
                {isAr ? 'ملاكي — عربية خاصة' : 'Private Car — Your Price'}
              </p>
              <p className="text-[10px] text-gray-600">
                {isAr
                  ? 'ليك لوحدك أو مع صحابك • اكتب السعر واختار السائق'
                  : 'Solo or with friends • Name your fare & pick a driver'}
              </p>
              <p className="text-[10px] font-bold text-[#886717] mt-0.5">
                {isAr ? 'من ~25–35 ج.م • توصيل لباب الجامعة' : 'From ~25–35 EGP • Direct to SVNU Gate'}
              </p>
            </div>
          </div>
          <ArrowIcon className="w-4 h-4 text-[#886717] shrink-0" aria-hidden="true" />
        </button>

        {/* Option 2: Microbus */}
        <button
          type="button"
          onClick={() => go('pass-public')}
          className="w-full svnu-dark-card rounded-xl p-3 text-start shadow-md transition-all flex items-center justify-between gap-2 text-white hover:brightness-110"
        >
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#d6ae47] text-[#1f2933] flex items-center justify-center shrink-0">
              <Bus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">
                {isAr ? 'ميكروباص — مواصلة ذكية' : 'Microbus — Smart Shared Ride'}
              </p>
              <p className="text-[10px] text-gray-300">
                {isAr
                  ? 'اضغط Need a Ride وخلي الميكروباص يجيلك'
                  : 'Tap Need a Ride so nearby buses head to your stop'}
              </p>
              <p className="text-[10px] font-bold text-[#d6ae47] mt-0.5">
                {isAr ? '5 – 6 ج.م فقط • أسرع وأوفر للطلاب' : 'Only 5–6 EGP • Fast & budget-friendly'}
              </p>
            </div>
          </div>
          <ArrowIcon className="w-4 h-4 text-[#d6ae47] shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

