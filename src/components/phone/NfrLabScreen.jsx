import React, { useState } from 'react';
import {
  WifiOff,
  Languages,
  EyeOff,
  Eye,
  Gauge,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function NfrLabScreen() {
  const {
    isAr,
    toggleLang,
    simulateNetworkDrop,
    networkState,
    activeTraceTarget,
    showToast,
  } = useApp();

  const [confirmedSim, setConfirmedSim] = useState(false);

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      <div className="svnu-hero-bg text-white px-3.5 py-3">
        <p className="text-[10px] font-semibold text-[#d6ae47]">
          {isAr ? 'مختبر اختبار المتطلبات غير الوظيفية' : 'Live NFR & Domain Lab'}
        </p>
        <h2 className="text-xs font-bold">
          {isAr ? 'تجربة الجودة والأمان لحظياً (28 NFR)' : 'Interactive Quality Verification (28 NFR)'}
        </h2>
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        {/* 1. Network Drop Recovery (PASS-NFR-06, PUB-NFR-05) */}
        <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-1.5 ${hl('nfr-network')}`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-900 flex items-center gap-1.5">
              <WifiOff className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              {isAr ? 'التعافي من انقطاع الشبكة' : 'Network Drop Recovery'}
            </span>
            <span className="text-[9px] font-mono font-bold text-[#886717]">PASS-NFR-06</span>
          </div>
          <p className="text-[10px] text-gray-600">
            {isAr
              ? 'يحفظ الرحلة المؤكدة ومسار السائق محلياً عند انقطاع الإنترنت ثم يزامنها تلقائياً.'
              : 'Preserves confirmed rides & routes locally during temporary disconnects.'}
          </p>
          <button
            type="button"
            disabled={networkState === 'offline'}
            onClick={simulateNetworkDrop}
            className="w-full py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#2d2d2d] text-[#d6ae47] text-[10px] font-bold disabled:opacity-50"
          >
            {networkState === 'offline'
              ? isAr
                ? 'جاري محاكاة الانقطاع والاستعادة…'
                : 'Simulating disconnect & recovery…'
              : isAr
              ? 'محاكاة انقطاع الإنترنت الآن'
              : 'Simulate Network Interruption'}
          </button>
        </div>

        {/* 2. Phone Privacy Masking Inspector (PASS-NFR-02, PASS-DR-07) */}
        <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-1.5 ${hl('nfr-privacy')}`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-900 flex items-center gap-1.5">
              {confirmedSim ? (
                <Eye className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              )}
              {isAr ? 'خصوصية رقم الهاتف' : 'Phone Privacy Gate'}
            </span>
            <span className="text-[9px] font-mono font-bold text-[#886717]">PASS-NFR-02</span>
          </div>
          <div className="bg-[#f4f5f7] rounded-lg px-2.5 py-1.5 flex items-center justify-between">
            <span className="text-[10px] text-gray-600">
              {confirmedSim
                ? isAr
                  ? 'بعد تأكيد الرحلة:'
                  : 'Post-Confirmation:'
                : isAr
                ? 'قبل التأكيد:'
                : 'Pre-Confirmation:'}
            </span>
            <span className="font-mono text-xs font-bold text-gray-900" dir="ltr">
              {confirmedSim ? '0109 842 1190' : '0109 ••• ••90'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedSim((v) => !v);
              showToast(
                !confirmedSim
                  ? 'Ride Confirmed → Phone shared with assigned driver only.'
                  : 'Pending State → Passenger phone strictly masked.',
                !confirmedSim
                  ? 'تم التأكيد ← مشاركة الرقم مع السائق المعين فقط.'
                  : 'قبل التأكيد ← إخفاء رقم الراكب بالكامل.',
                'gold'
              );
            }}
            className="w-full py-1.5 rounded-lg bg-[#886717]/10 hover:bg-[#886717] text-[#886717] hover:text-white text-[10px] font-bold transition-colors"
          >
            {confirmedSim
              ? isAr
                ? 'عرض حالة ما قبل التأكيد'
                : 'Preview Pre-Confirmation Mask'
              : isAr
              ? 'محاكاة تأكيد الرحلة وكشف الرقم'
              : 'Simulate Confirmation Unlock'}
          </button>
        </div>

        {/* 3. Bilingual RTL/LTR Toggle (PASS-NFR-07) */}
        <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm flex items-center justify-between ${hl('nfr-i18n')}`}>
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#886717]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold text-gray-900">
                {isAr ? 'دعم العربية والإنجليزية' : 'Arabic & English (RTL/LTR)'}
              </p>
              <p className="text-[9px] text-gray-500">PASS-NFR-07 • Cairo Typography</p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleLang}
            className="px-2.5 py-1 rounded-lg bg-[#886717] text-white text-[10px] font-bold"
          >
            {isAr ? 'English' : 'العربية'}
          </button>
        </div>

        {/* 4. Performance & Security SLA Benchmarks */}
        <div className={`svnu-dark-card rounded-xl p-2.5 text-white space-y-1.5 ${hl('nfr-perf')}`}>
          <p className="text-[10px] font-bold text-[#d6ae47] flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
            {isAr ? 'مؤشرات الأداء والأمان المستهدفة' : 'Live SLA & Security Targets'}
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
            {[
              { label: 'PRIV-NFR-01', val: '0.4s / ≤2s' },
              { label: 'PASS-NFR-03', val: '0.8s / ≤5s' },
              { label: 'PUB-NFR-02', val: 'GPS 10s' },
              { label: 'AUTH-NFR-01', val: 'Salt+Hash' },
            ].map((m) => (
              <div
                key={m.label}
                className="bg-white/10 rounded-lg px-2 py-1 flex items-center justify-between"
              >
                <span className="font-mono text-[9px] text-gray-300">{m.label}</span>
                <span className="font-bold text-emerald-300 flex items-center gap-0.5 text-[9px]">
                  <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
                  {m.val}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 text-[9px] text-gray-300 pt-0.5">
            <ShieldCheck className="w-3 h-3 text-[#d6ae47]" aria-hidden="true" />
            <span>
              {isAr
                ? 'معمارية معيارية (PRIV-NFR-05) جاهزة للدمج داخل SVNU Laravel /dashboard'
                : 'Modular design (PRIV-NFR-05) ready to plug into SVNU Laravel /dashboard'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

