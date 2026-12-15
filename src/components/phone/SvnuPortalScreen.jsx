import React from 'react';
import {
  Car,
  Bus,
  GraduationCap,
  CalendarDays,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import SvnuCrest from '../SvnuCrest.jsx';

export default function SvnuPortalScreen() {
  const { isAr, setFreePlay, setPhoneScreen, auth, showToast } = useApp();
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const launchModule = (screenId) => {
    setFreePlay(true);
    setPhoneScreen(screenId);
    showToast(
      'Launched على السكة — Al-Sekka from SVNU Portal!',
      'تم تشغيل على السكة — Al-Sekka من بوابة SVNU!',
      'gold'
    );
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Authentic SVNU Portal Mobile Header */}
      <div className="bg-white border-b border-gray-200 px-3.5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-white border border-gray-200 shadow-sm flex items-center justify-center p-0.5">
            <SvnuCrest size={32} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-900 leading-tight">
              {isAr ? 'جامعة جنوب الوادي الأهلية' : 'South Valley National Univ.'}
            </p>
            <p className="text-[10px] font-semibold text-[#886717]">
              {isAr ? 'البوابة الإلكترونية • /dashboard' : 'SVNU Portal • /dashboard'}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#886717]/10 text-[#886717]">
          PWA
        </span>
      </div>

      {/* Hero Greeting Banner (Exact SVNU Gradient & Dot Texture) */}
      <div className="svnu-hero-bg svnu-hero-dots text-white px-4 py-4 relative overflow-hidden">
        <div className="inline-flex items-center gap-1.5 svnu-badge-pill rounded-full px-2.5 py-0.5 text-[10px] font-semibold mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d6ae47] animate-pulse" aria-hidden="true" />
          <span>{isAr ? 'حساب جامعي موحد • قنا' : 'Unified SVNU Account • Qena'}</span>
        </div>
        <h2 className="text-sm font-bold leading-snug">
          {isAr ? `أهلاً، ${auth.userNameAr}` : `Welcome, ${auth.userNameEn}`}
        </h2>
        <p className="text-[11px] text-gray-200 mt-0.5">
          {isAr
            ? 'الخدمات الرقمية لطلاب برنامج الحاسبات والذكاء الاصطناعي'
            : 'CS & AI Student Digital Services Hub'}
        </p>
      </div>

      {/* Portal Modules Grid with Spotlight "على السكة — Al-Sekka" Integration Card */}
      <div className="p-3.5 space-y-3 flex-1">
        {/* Highlighted Featured Module: على السكة */}
        <div className="svnu-warm-card rounded-xl border-2 border-[#b8860b]/50 shadow-md p-3.5 relative">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-[#886717] text-white flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4 text-[#d6ae47]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  على السكة — Al-Sekka
                </h3>
                <p className="text-[10px] font-semibold text-[#886717]">
                  {isAr ? 'النقل الطلابي الذكي (قنا ⇄ الجامعة)' : 'Smart Campus Mobility (Qena ⇄ SVNU)'}
                </p>
              </div>
            </div>
            <span className="text-[9px] font-bold bg-[#d6ae47] text-[#1f2933] px-2 py-0.5 rounded-full">
              {isAr ? 'جديد' : 'NEW'}
            </span>
          </div>

          <p className="text-[11px] text-gray-600 leading-relaxed mb-3">
            {isAr
              ? 'اطلب رحلة ملاكي بالسعر المناسب لك أو اضغط Need a Ride لتوجيه الميكروباصات لمحطتك لحظياً.'
              : 'Negotiate Private rides inDrive-style or tap Need a Ride to steer microbuses to your Qena stop live.'}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => launchModule('pass-private')}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[11px] font-bold py-2 px-2 shadow-sm transition-colors"
            >
              <Car className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'ملاكي (Private)' : 'Private Ride'}</span>
            </button>
            <button
              type="button"
              onClick={() => launchModule('pass-public')}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#2d2d2d] text-[#d6ae47] text-[11px] font-bold py-2 px-2 shadow-sm transition-colors"
            >
              <Bus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'ميكروباص (Public)' : 'Public Bus'}</span>
            </button>
          </div>
        </div>

        {/* Driver Portal Entry Row */}
        <button
          type="button"
          onClick={() => launchModule('pub-driver')}
          className="w-full rounded-xl bg-white border border-gray-200 hover:border-[#886717] p-2.5 flex items-center justify-between shadow-sm transition-colors text-start"
        >
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">
                {isAr ? 'وضع السائقين والخريطة الحرارية' : 'Driver Mode & Heat Map'}
              </p>
              <p className="text-[10px] text-gray-500">
                {isAr ? 'ميكروباص + ملاكي (للسائقين المعتمدين)' : 'Microbus + Private (Verified Drivers)'}
              </p>
            </div>
          </div>
          <ArrowIcon className="w-4 h-4 text-[#886717]" aria-hidden="true" />
        </button>

        {/* Native SVNU Portal Sibling Services (showing seamless merge) */}
        <div>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1.5">
            {isAr ? 'خدمات البوابة الأخرى' : 'Other SVNU Portal Services'}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: GraduationCap, ar: 'النتائج', en: 'Grades' },
              { icon: CalendarDays, ar: 'الجداول', en: 'Schedule' },
              { icon: BookOpen, ar: 'المقررات', en: 'Courses' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.en}
                  className="rounded-lg bg-white border border-gray-200/80 p-2 flex flex-col items-center text-center gap-1 opacity-80"
                >
                  <div className="h-7 w-7 rounded-md bg-[#886717]/10 text-[#886717] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] font-semibold text-gray-700">
                    {isAr ? item.ar : item.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

