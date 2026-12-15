import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Languages,
  Maximize2,
  Minimize2,
  RotateCcw,
  LayoutGrid,
  X,
  Info,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { SLIDE_META, UI_TEXT } from '../../data/i18n.js';
import SvnuCrest from '../SvnuCrest.jsx';
import PhoneFrame from '../PhoneFrame.jsx';
import PhoneApp from '../phone/PhoneApp.jsx';
import SlideView from './SlideView.jsx';

export default function PresentationShell() {
  const {
    lang,
    isAr,
    toggleLang,
    slideIndex,
    setSlideIndex,
    nextSlide,
    prevSlide,
    resetAllDemo,
  } = useApp();

  const t = UI_TEXT[lang];
  const dialogRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Fullscreen state listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if blocked by browser policy
    }
  };

  const openSlideModal = () => {
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeSlideModal = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
  };

  // Keyboard shortcuts (ignored while typing in phone form inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        return;
      }
      if (dialogRef.current?.open) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (isAr) prevSlide();
        else nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (isAr) nextSlide();
        else prevSlide();
      } else if (e.key.toLowerCase() === 'l' && !e.ctrlKey && !e.metaKey) {
        toggleLang();
      } else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'g' && !e.ctrlKey && !e.metaKey) {
        openSlideModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAr, nextSlide, prevSlide, toggleLang]);

  const currentSlide = SLIDE_META[slideIndex];
  const progressPct = ((slideIndex + 1) / SLIDE_META.length) * 100;

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] flex flex-col bg-[#f4f5f7] text-[#111827] lg:overflow-hidden">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#slide-main"
        className="visually-hidden focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-[#886717] focus:text-white focus:px-3 focus:py-1.5 focus:rounded-lg focus:text-xs focus:font-bold"
      >
        {isAr ? 'تخطي إلى المحتوى' : 'Skip to slide content'}
      </a>

      {/* SVNU Branded Top Presentation Header */}
      <header className="shrink-0 bg-white border-b border-gray-200 relative z-20">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between gap-3">
          {/* Brand Stack matching portal-svnu.qena-univ.net */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 rounded-lg bg-white border border-gray-200 shadow-sm flex items-center justify-center p-0.5 shrink-0">
              <SvnuCrest size={38} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-extrabold text-gray-900 truncate">
                  {t.brandBoth}
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#886717]/10 text-[#886717]">
                  {isAr ? currentSlide.tagAr : currentSlide.tagEn}
                </span>
              </div>
              <p className="text-[11px] font-semibold text-[#886717] truncate">
                {t.portalName}
              </p>
            </div>
          </div>

          {/* Right Action Controls */}
          <nav aria-label="Presentation controls" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={openSlideModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white hover:border-[#886717] hover:text-[#886717] px-2.5 py-1.5 text-xs font-bold text-gray-700 transition-colors"
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.slides}</span>
              <span className="font-mono text-[11px] text-[#886717]" dir="ltr">
                {slideIndex + 1}/{SLIDE_META.length}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] active:bg-[#755811] text-white px-3 py-1.5 text-xs font-bold shadow-sm transition-colors"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={resetAllDemo}
              aria-label={t.resetDemo}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 px-2.5 py-1.5 text-xs font-semibold text-gray-700"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">{t.resetDemo}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
              className="hidden sm:inline-flex items-center justify-center h-8 w-8 rounded-lg border border-gray-200 bg-white hover:border-[#886717] hover:text-[#886717] text-gray-700 transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </nav>
        </div>

        {/* Gold Progress Rail */}
        <div className="h-[3px] w-full bg-gray-100">
          <div
            className="h-full bg-gradient-to-r from-[#886717] via-[#b8860b] to-[#d6ae47] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Split-Screen Stage: Left = Academic Requirements Slide | Right = Interactive Phone MVP */}
      <main
        id="slide-main"
        className="flex-1 min-h-0 max-w-[1520px] w-full mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch"
      >
        {/* Slide Content Column */}
        <section className="flex-1 min-w-0 min-h-0 flex flex-col justify-between gap-3">
          <div className="flex-1 min-h-0 svnu-scroll pe-1">
            <SlideView />
          </div>

          {/* Bottom Slide Navigation Bar */}
          <footer className="shrink-0 bg-white rounded-2xl border border-gray-200 shadow-sm px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={slideIndex === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white hover:border-[#886717] hover:text-[#886717] disabled:opacity-40 disabled:pointer-events-none px-3 py-1.5 text-xs font-bold text-gray-800 transition-colors"
              >
                <PrevIcon className="w-4 h-4" aria-hidden="true" />
                <span>{t.prev}</span>
              </button>

              <button
                type="button"
                onClick={nextSlide}
                disabled={slideIndex === SLIDE_META.length - 1}
                className="inline-flex items-center gap-1 rounded-lg bg-[#886717] hover:bg-[#9a7520] active:bg-[#755811] disabled:opacity-40 disabled:pointer-events-none px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-colors"
              >
                <span>{t.next}</span>
                <NextIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Slide Progress Dots */}
            <div className="hidden md:flex items-center gap-1.5" role="group" aria-label="Slide selector">
              {SLIDE_META.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSlideIndex(s.index)}
                  aria-label={`${isAr ? 'شريحة' : 'Slide'} ${s.index + 1}: ${isAr ? s.titleAr : s.titleEn}`}
                  aria-current={slideIndex === s.index ? 'step' : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    slideIndex === s.index
                      ? 'w-7 bg-[#886717]'
                      : 'w-2.5 bg-gray-300 hover:bg-[#b8860b]/60'
                  }`}
                />
              ))}
            </div>

            {/* Interactive Try Hint */}
            <div className="hidden xl:flex items-center gap-1.5 text-[11px] font-semibold text-gray-500">
              <Info className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              <span>{t.tryPhoneHint}</span>
            </div>
          </footer>
        </section>

        {/* Right Interactive Smartphone MVP Column */}
        <aside
          aria-label={isAr ? 'النموذج التفاعلي لتطبيق على السكة' : 'Interactive Al-Sekka Phone MVP'}
          className="shrink-0 w-full lg:w-[376px] xl:w-[396px] flex flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-white via-[#fefce8]/40 to-white border border-gray-200/90 shadow-inner p-3 lg:p-4"
        >
          <PhoneFrame>
            <PhoneApp />
          </PhoneFrame>
        </aside>
      </main>

      {/* Native Accessible <dialog> for All-Slides Jump Grid (Modern Web Guidance) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="slides-modal-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeSlideModal();
        }}
        className="w-full max-w-3xl rounded-2xl p-0 bg-white border border-gray-200 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        <div className="svnu-hero-subtle text-white px-5 py-3.5 flex items-center justify-between">
          <div>
            <h2 id="slides-modal-title" className="text-base font-bold">
              {isAr ? `فهرس الشرائح (${SLIDE_META.length} شرائح)` : `Presentation Slides (${SLIDE_META.length} Slides)`}
            </h2>
            <p className="text-xs text-[#d6ae47]">
              {isAr
                ? 'اختصارات لوحة المفاتيح: الأسهم للتنقل • L لتبديل اللغة • F لملء الشاشة • G للفهرس'
                : 'Keyboard shortcuts: Arrows to navigate • L for EN/AR • F for Fullscreen • G for Grid'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeSlideModal}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-[70dvh] svnu-scroll">
          {SLIDE_META.map((s) => {
            const active = slideIndex === s.index;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => {
                  setSlideIndex(s.index);
                  closeSlideModal();
                }}
                className={`rounded-xl p-3 text-start border transition-all ${
                  active
                    ? 'bg-[#fefce8] border-2 border-[#886717] shadow-sm'
                    : 'bg-white border-gray-200 hover:border-[#886717]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-extrabold text-[#886717]">
                    {isAr ? `شريحة ${s.index + 1}` : `Slide ${s.index + 1}`}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    {isAr ? s.tagAr : s.tagEn}
                  </span>
                </div>
                <p className="text-xs font-bold text-gray-900 leading-snug">
                  {isAr ? s.titleAr : s.titleEn}
                </p>
              </button>
            );
          })}
        </div>
      </dialog>
    </div>
  );
}

