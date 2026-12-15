import React, { useState } from 'react';
import { Clock, Frown, Smile, Bus, Sparkles, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import QenaMap from '../QenaMap.jsx';

export default function CompareScreen() {
  const { isAr } = useApp();
  const [view, setView] = useState('before'); // 'before' | 'after'

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      <div className="svnu-hero-subtle text-white px-4 py-3">
        <p className="text-[10px] font-semibold text-[#d6ae47]">
          {isAr ? 'قارن الفرق بنفسك' : 'Tap to Compare the Difference'}
        </p>
        <h2 className="text-xs font-bold">
          {isAr ? 'يوم الطالب في قنا: قبل وبعد «على السكة»' : 'A Student Morning in Qena: Before vs. After'}
        </h2>
      </div>

      {/* Big Friendly Switch */}
      <div className="bg-white border-b border-gray-200 p-2.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setView('before')}
          aria-pressed={view === 'before'}
          className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
            view === 'before'
              ? 'bg-red-600 text-white border-red-600 shadow-sm'
              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
          }`}
        >
          <Frown className="w-4 h-4" aria-hidden="true" />
          <span>{isAr ? 'بدون «على السكة»' : 'Without Al-Sekka'}</span>
        </button>

        <button
          type="button"
          onClick={() => setView('after')}
          aria-pressed={view === 'after'}
          className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
            view === 'after'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
          }`}
        >
          <Smile className="w-4 h-4" aria-hidden="true" />
          <span>{isAr ? 'مع «على السكة»' : 'With Al-Sekka'}</span>
        </button>
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        {view === 'before' ? (
          <>
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-center space-y-1">
              <div className="inline-flex items-center gap-1 text-red-700 text-xs font-bold">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'متوسط الانتظار: 25 – 40 دقيقة' : 'Wait Time: 25 – 40 Minutes'}</span>
              </div>
              <p className="text-[11px] text-red-900/80">
                {isAr
                  ? '«الطلاب واقفين في الشمس عند ميدان الساعة ومفيش ولا ميكروباص عارف إنهم هناك!»'
                  : '"15 students waiting at El-Saa Square—while empty microbuses are circling somewhere else!"'}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-3 space-y-2.5">
              {[
                {
                  stopAr: 'محطة قطار قنا',
                  stopEn: 'Qena Train Station',
                  noteAr: 'زحام كبير.. ولا يوجد ميكروباصات',
                  noteEn: 'Crowded stop — 0 microbuses nearby',
                  badgeAr: 'تكدس!',
                  badgeEn: 'Stuck!',
                },
                {
                  stopAr: 'ميدان الساعة',
                  stopEn: 'El-Saa Square',
                  noteAr: 'الطلاب مش عارفين العربية جاية إمتى',
                  noteEn: 'Students guessing when the next bus arrives',
                  badgeAr: 'انتظار طويل',
                  badgeEn: 'Long Wait',
                },
                {
                  stopAr: 'شارع آخر فاضي',
                  stopEn: 'Quiet Side Street',
                  noteAr: '4 ميكروباصات واقفة مستنية ركاب ومفيش حد!',
                  noteEn: '4 empty microbuses waiting with zero riders!',
                  badgeAr: 'وقت ضايع',
                  badgeEn: 'Wasted Trips',
                },
              ].map((item) => (
                <div
                  key={item.stopEn}
                  className="flex items-start justify-between gap-2 pb-2 border-b last:border-b-0 last:pb-0 border-gray-100"
                >
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold text-gray-900">
                        {isAr ? item.stopAr : item.stopEn}
                      </p>
                      <p className="text-[10px] text-gray-600">
                        {isAr ? item.noteAr : item.noteEn}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[9px] font-bold bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">
                    {isAr ? item.badgeAr : item.badgeEn}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setView('after')}
              className="w-full py-2 rounded-xl bg-[#886717] hover:bg-[#9a7520] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'شوف إزاي «على السكة» بيحلها ←' : 'See How Al-Sekka Fixes This →'}</span>
            </button>
          </>
        ) : (
          <>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-center space-y-0.5">
              <div className="inline-flex items-center gap-1 text-emerald-800 text-xs font-bold">
                <Bus className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'وصول أسرع: 3 – 5 دقائق!' : 'Faster Pickup: 3 – 5 Minutes!'}</span>
              </div>
              <p className="text-[10px] text-emerald-900/80">
                {isAr
                  ? 'السائقون يشوفون أماكن الزحام فوراً ويتجهون مباشرة للطلاب!'
                  : 'Drivers see exactly where students are waiting and head straight there!'}
              </p>
            </div>

            <QenaMap mode="heatmap" compact />

            <div className="bg-white rounded-xl border border-gray-200 p-2.5 text-[11px] text-gray-700 space-y-1">
              <p className="font-bold text-[#886717]">
                {isAr ? 'الكل كسبان:' : 'Everyone wins:'}
              </p>
              <p>
                {isAr
                  ? '✓ الطالب يلحق محاضرته بدون توتر  •  ✓ السائق يملأ عربيته أسرع بدون لف على الفاضي.'
                  : '✓ Students reach class on time  •  ✓ Drivers fill seats faster with zero wasted fuel.'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

