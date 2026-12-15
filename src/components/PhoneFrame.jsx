import React from 'react';
import { Wifi, WifiOff, BatteryFull, Signal, Unlock, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { UI_TEXT } from '../data/i18n.js';

const SCREEN_TABS = [
  { id: 'portal', en: 'SVNU', ar: 'البوابة' },
  { id: 'auth', en: 'Auth', ar: 'دخول' },
  { id: 'driver-verify', en: 'Admin', ar: 'اعتماد' },
  { id: 'pass-private', en: 'Private', ar: 'ملاكي' },
  { id: 'pass-public', en: 'Public', ar: 'ميكروباص' },
  { id: 'pub-driver', en: 'HeatMap', ar: 'حرارية' },
  { id: 'priv-driver', en: 'DrvDash', ar: 'سائق' },
  { id: 'nfr-lab', en: 'NFR', ar: 'جودة' },
];

export default function PhoneFrame({ children }) {
  const {
    lang,
    isAr,
    freePlay,
    setFreePlay,
    phoneScreen,
    setPhoneScreen,
    networkState,
    toast,
  } = useApp();
  const t = UI_TEXT[lang];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full select-none">
      {/* Top Sync / Free-Play Control Bar above Phone */}
      <div className="flex items-center justify-between w-full max-w-[356px] mb-2 px-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-600">
          <span className="h-2 w-2 rounded-full bg-[#b8860b] animate-pulse" aria-hidden="true" />
          <span>{t.phoneLiveLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => setFreePlay(!freePlay)}
          aria-pressed={freePlay}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border transition-colors ${
            freePlay
              ? 'bg-[#1a1a1a] text-[#d6ae47] border-[#b8860b]'
              : 'bg-white text-[#886717] border-[#886717]/30 hover:bg-[#886717]/10'
          }`}
        >
          {freePlay ? <Unlock className="w-3 h-3" aria-hidden="true" /> : <Lock className="w-3 h-3" aria-hidden="true" />}
          <span>{freePlay ? t.freePlay : t.synced}</span>
        </button>
      </div>

      {/* Smartphone Hardware Bezel */}
      <div className="relative w-full max-w-[352px] h-[630px] max-h-[calc(100dvh-132px)] rounded-[42px] bg-[#141414] p-[10px] shadow-[0_24px_60px_-14px_rgba(26,26,26,0.45)] ring-2 ring-[#b8860b]/45 flex flex-col">
        {/* Subtle side hardware buttons */}
        <div className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-9 rounded-l bg-[#2d2d2d]" aria-hidden="true" />
        <div className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-12 rounded-l bg-[#2d2d2d]" aria-hidden="true" />
        <div className="hidden sm:block absolute -right-[3px] top-28 w-[3px] h-14 rounded-r bg-[#2d2d2d]" aria-hidden="true" />

        {/* Inner Screen */}
        <div className="relative flex-1 rounded-[33px] bg-[#f4f5f7] overflow-hidden flex flex-col border border-white/10">
          {/* Status Bar + Dynamic Island */}
          <div
            className="shrink-0 bg-[#1a1a1a] text-white px-5 pt-2 pb-1.5 flex items-center justify-between text-[11px] font-semibold relative"
            dir="ltr"
          >
            <span>9:41</span>
            {/* Dynamic Island */}
            <div className="w-[82px] h-[19px] rounded-full bg-black border border-white/10 flex items-center justify-end pr-2">
              <span className="h-2 w-2 rounded-full bg-[#1f2937] ring-1 ring-[#b8860b]/50" />
            </div>
            <div className="flex items-center gap-1.5 text-gray-200">
              <Signal className="w-3 h-3" aria-hidden="true" />
              {networkState === 'offline' ? (
                <WifiOff className="w-3 h-3 text-red-400" aria-hidden="true" />
              ) : (
                <Wifi className="w-3 h-3 text-[#d6ae47]" aria-hidden="true" />
              )}
              <BatteryFull className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </div>

          {/* Network Interruption Banner (PASS-NFR-06, PUB-NFR-05) */}
          {networkState !== 'online' && (
            <div
              role="alert"
              className={`shrink-0 px-3 py-1.5 text-[11px] font-semibold text-center ${
                networkState === 'offline'
                  ? 'bg-red-700 text-white'
                  : 'bg-emerald-700 text-white'
              }`}
            >
              {networkState === 'offline' ? t.offlineBanner : t.recoveredBanner}
            </div>
          )}

          {/* Free-Play Quick Screen Bar */}
          {freePlay && (
            <div className="shrink-0 bg-[#242424] border-b border-[#b8860b]/30 px-2 py-1.5 flex items-center gap-1 overflow-x-auto">
              {SCREEN_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPhoneScreen(tab.id)}
                  className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors ${
                    phoneScreen === tab.id
                      ? 'bg-[#d6ae47] text-[#1f2933]'
                      : 'bg-white/10 text-gray-200 hover:bg-white/20'
                  }`}
                >
                  {isAr ? tab.ar : tab.en}
                </button>
              ))}
            </div>
          )}

          {/* Interactive MVP Viewport */}
          <div className="flex-1 phone-scroll relative bg-[#f4f5f7] flex flex-col">
            {children}
          </div>

          {/* Live Toast Overlay inside Phone (positioned cleanly at top below status bar so bottom buttons stay unobstructed) */}
          {toast && (
            <div
              aria-live="polite"
              className={`absolute top-10 inset-x-3 z-30 rounded-xl px-3 py-2 text-[11px] font-semibold shadow-xl border animate-slide-in pointer-events-none ${
                toast.tone === 'error'
                  ? 'bg-red-950/95 text-red-100 border-red-500/60'
                  : toast.tone === 'success'
                  ? 'bg-emerald-950/95 text-emerald-100 border-emerald-500/60'
                  : toast.tone === 'amber'
                  ? 'bg-amber-950/95 text-amber-100 border-amber-500/60'
                  : 'bg-[#1a1a1a]/95 text-[#f4f5f7] border-[#b8860b]/60'
              }`}
            >
              {isAr ? toast.msgAr : toast.msgEn}
            </div>
          )}

          {/* Home Bar */}
          <div className="shrink-0 bg-white border-t border-gray-100 py-1.5 flex justify-center">
            <div className="w-24 h-1 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

