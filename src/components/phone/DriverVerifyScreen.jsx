import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Car,
  FileCheck2,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  Ban,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function DriverVerifyScreen() {
  const {
    isAr,
    driverAccount,
    setDriverAccount,
    activeTraceTarget,
    showToast,
    setFreePlay,
    setPhoneScreen,
  } = useApp();

  const [ageInput, setAgeInput] = useState(driverAccount.age);
  const [plateInput, setPlateInput] = useState(driverAccount.plate);

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  const handleSubmitUpdate = () => {
    if (Number(ageInput) < 18) {
      showToast(
        'AUTH-DR-01 Violation: Driver must be at least 18 years old!',
        'مخالفة AUTH-DR-01: يجب ألا يقل عمر السائق عن 18 عاماً!',
        'error'
      );
      return;
    }
    setDriverAccount((prev) => ({
      ...prev,
      age: Number(ageInput),
      plate: plateInput,
      pendingEditReview: true,
      status: 'pending',
    }));
    showToast(
      'AUTH-FR-08: Vehicle/license update submitted for Admin review!',
      'AUTH-FR-08: تم إرسال تعديلات الرخصة/المركبة لمراجعة الإدارة!',
      'amber'
    );
  };

  const handleTryDriverMode = () => {
    if (driverAccount.status !== 'approved') {
      showToast(
        `AUTH-FR-12 Blocked: Account is ${driverAccount.status.toUpperCase()} — driver services restricted!`,
        `حظر AUTH-FR-12: الحساب ${driverAccount.status === 'pending' ? 'قيد المراجعة' : 'موقوف'} — ممنوع دخول خدمات السائق!`,
        'error'
      );
      return;
    }
    setFreePlay(true);
    setPhoneScreen('priv-driver');
    showToast('Approved driver granted access (RBAC verified).', 'تم السماح للسائق المعتمد بالدخول.', 'success');
  };

  const setAdminDecision = (nextStatus) => {
    setDriverAccount((prev) => ({
      ...prev,
      status: nextStatus,
      pendingEditReview: false,
    }));
    if (nextStatus === 'approved') {
      showToast('Admin Approved driver! Services unlocked (AUTH-FR-09).', 'وافق المشرف على السائق! تم فتح خدمات السائق.', 'success');
    } else if (nextStatus === 'suspended') {
      showToast('Admin Suspended driver — access immediately revoked (AUTH-FR-12).', 'تم إيقاف حساب السائق وسحب الصلاحية فوراً.', 'error');
    } else {
      showToast('Account moved back to Pending Review.', 'تمت إعادة الحساب لحالة قيد المراجعة.', 'amber');
    }
  };

  const statusMeta = {
    pending: {
      bg: 'bg-amber-50 border-amber-300 text-amber-900',
      badge: 'bg-amber-500 text-white',
      en: 'Pending Admin Review',
      ar: 'قيد مراجعة الإدارة',
      icon: ShieldAlert,
    },
    approved: {
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-900',
      badge: 'bg-emerald-600 text-white',
      en: 'Verified & Approved',
      ar: 'موثق ومعتمد للعمل',
      icon: ShieldCheck,
    },
    suspended: {
      bg: 'bg-red-50 border-red-300 text-red-900',
      badge: 'bg-red-600 text-white',
      en: 'Suspended Account',
      ar: 'حساب موقوف',
      icon: Ban,
    },
  }[driverAccount.status];

  const StatusIcon = statusMeta.icon;

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Header */}
      <div className="svnu-hero-subtle text-white px-4 py-3">
        <p className="text-[10px] font-semibold text-[#d6ae47]">
          {isAr ? 'توثيق السائقين وبوابة الاعتماد' : 'Driver Verification & Admin Gate'}
        </p>
        <h2 className="text-xs font-bold">
          {isAr ? driverAccount.nameAr : driverAccount.nameEn}
        </h2>
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        {/* Verification Status Banner (AUTH-FR-10) */}
        <div className={`rounded-xl border p-2.5 flex items-center justify-between ${statusMeta.bg} ${hl('drv-status')}`}>
          <div className="flex items-center gap-2">
            <StatusIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-semibold opacity-80">
                {isAr ? 'حالة الحساب (AUTH-FR-10)' : 'Account Status (AUTH-FR-10)'}
              </p>
              <p className="text-xs font-bold">{isAr ? statusMeta.ar : statusMeta.en}</p>
            </div>
          </div>
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${statusMeta.badge}`}>
            {driverAccount.status}
          </span>
        </div>

        {/* Driver Access Restriction Gate Test (AUTH-FR-12, AUTH-NFR-04) */}
        <button
          type="button"
          onClick={handleTryDriverMode}
          className={`w-full rounded-xl p-2.5 border flex items-center justify-between text-xs font-bold transition-all ${
            driverAccount.status === 'approved'
              ? 'bg-[#886717] hover:bg-[#9a7520] text-white border-[#886717] shadow-sm'
              : 'bg-gray-200 text-gray-600 border-gray-300 hover:bg-red-50 hover:text-red-700 hover:border-red-300'
          } ${hl('drv-gate')}`}
        >
          <span className="flex items-center gap-1.5">
            {driverAccount.status === 'approved' ? (
              <Unlock className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Lock className="w-4 h-4" aria-hidden="true" />
            )}
            <span>
              {driverAccount.status === 'approved'
                ? isAr
                  ? 'دخول خدمات السائق (مسموح)'
                  : 'Enter Driver Services (Unlocked)'
                : isAr
                ? 'جرب دخول خدمات السائق (محظور)'
                : 'Try Driver Services (Blocked)'}
            </span>
          </span>
          <span className="text-[9px] font-mono opacity-80">AUTH-FR-12</span>
        </button>

        {/* Eligibility & Vehicle Info Update (AUTH-FR-06, 08, DR-01, DR-03) */}
        <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2 ${hl('drv-eligibility')} ${hl('drv-profile')} ${hl('drv-review')}`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-800 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              {isAr ? 'بيانات السائق والمركبة' : 'Driver & Vehicle Docs'}
            </span>
            <span className="text-[9px] font-bold text-[#886717] bg-[#886717]/10 px-1.5 py-0.5 rounded">
              {isAr ? 'السن ≥ 18' : 'Age ≥ 18'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="drv-age" className="block text-[9px] font-bold text-gray-600 mb-0.5">
                {isAr ? 'العمر (AUTH-DR-01)' : 'Age (AUTH-DR-01)'}
              </label>
              <input
                id="drv-age"
                type="number"
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                className="w-full h-7 px-2 rounded-lg border border-gray-300 text-xs font-bold"
              />
            </div>
            <div>
              <label htmlFor="drv-plate" className="block text-[9px] font-bold text-gray-600 mb-0.5">
                {isAr ? 'لوحة المركبة (DR-03)' : 'Plate (AUTH-DR-03)'}
              </label>
              <input
                id="drv-plate"
                type="text"
                value={plateInput}
                onChange={(e) => setPlateInput(e.target.value)}
                className="w-full h-7 px-2 rounded-lg border border-gray-300 text-xs font-bold"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmitUpdate}
            className="w-full py-1.5 rounded-lg bg-[#886717]/10 hover:bg-[#886717] text-[#886717] hover:text-white text-[11px] font-bold transition-colors flex items-center justify-center gap-1"
          >
            <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'إرسال التعديل لمراجعة الإدارة (AUTH-FR-08)' : 'Submit Edit for Admin Review (AUTH-FR-08)'}</span>
          </button>
        </div>

        {/* Live Admin Approval Console (AUTH-FR-09, AUTH-DR-02) */}
        <div className={`svnu-dark-card rounded-xl p-2.5 text-white space-y-2 ${hl('drv-admin')}`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#d6ae47]">
              {isAr ? 'لوحة المشرف الحية (AUTH-FR-09)' : 'Live Admin Review Panel (AUTH-FR-09)'}
            </span>
            <span className="text-[9px] font-mono text-gray-300">{driverAccount.licenseNo}</span>
          </div>
          <p className="text-[10px] text-gray-300">
            {isAr
              ? 'تحكم فوراً في اعتماد السائق وشاهد فتح أو حظر الصلاحية:'
              : 'Approve, reject, or suspend this driver live to test the RBAC gate:'}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setAdminDecision('approved')}
              className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'اعتماد' : 'Approve'}</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminDecision('pending')}
              className="py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-bold"
            >
              {isAr ? 'مراجعة' : 'Pending'}
            </button>
            <button
              type="button"
              onClick={() => setAdminDecision('suspended')}
              className="py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <XCircle className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'إيقاف' : 'Suspend'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

