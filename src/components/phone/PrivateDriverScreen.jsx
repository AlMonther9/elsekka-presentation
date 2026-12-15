import React, { useState } from 'react';
import {
  Car,
  Check,
  X,
  Phone,
  Play,
  Flag,
  ShieldAlert,
  Banknote,
  Clock,
  Lock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { getStopById } from '../../data/qenaLocations.js';

export default function PrivateDriverScreen() {
  const {
    isAr,
    privateRequests,
    driverAcceptPrivateRequest,
    driverSendCounteroffer,
    updatePrivateRideStatus,
    activeTraceTarget,
    showToast,
  } = useApp();

  const [counterDraft, setCounterDraft] = useState({});

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  const myActiveTrip = privateRequests.find(
    (r) =>
      (r.status === 'confirmed' || r.status === 'started') &&
      (r.assignedDriverId === 'me-driver' || r.assignedDriverId === 'drv-priv-1')
  );

  const openRequests = privateRequests.filter(
    (r) => r.status === 'open' || r.status === 'counteroffer'
  );
  const lockedRequests = privateRequests.filter(
    (r) => r.status === 'assigned_other' || r.status === 'cancelled'
  );

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Header (PRIV-FR-01, 02) */}
      <div className={`svnu-hero-subtle text-white px-3.5 py-2.5 flex items-center justify-between ${hl('privdrv-dash')}`}>
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[#d6ae47] text-[#1f2933] flex items-center justify-center">
            <Car className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-bold">
              {isAr ? 'لوحة السائق الخاص (Private)' : 'Private Driver Dashboard'}
            </h2>
            <p className="text-[10px] text-[#d6ae47]">
              {isAr ? 'استجابة الطلبات ≤ 2 ثانية (PRIV-NFR-01)' : 'Actions processed ≤ 2s (PRIV-NFR-01)'}
            </p>
          </div>
        </div>
        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
          {isAr ? 'معتمد' : 'Verified'}
        </span>
      </div>

      <div className="p-2.5 space-y-2.5 flex-1">
        {/* ACTIVE CONFIRMED / STARTED RIDE (PRIV-FR-06, 07, DR-02, 05, 06) */}
        {myActiveTrip && (
          <div className={`bg-white rounded-xl border-2 border-[#886717] p-2.5 shadow-md space-y-2 ${hl('privdrv-active')}`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#886717] text-white">
                {myActiveTrip.status === 'started'
                  ? isAr
                    ? 'الرحلة جارية'
                    : 'TRIP STARTED'
                  : isAr
                  ? 'رحلة مؤكدة'
                  : 'CONFIRMED TRIP'}
              </span>
              <span className="text-xs font-extrabold text-[#886717]">
                {myActiveTrip.agreedFare} {isAr ? 'ج.م' : 'EGP'} 🔒
              </span>
            </div>

            <div className="text-[11px]">
              <p className="font-bold text-gray-900">
                {isAr ? myActiveTrip.passengerNameAr : myActiveTrip.passengerNameEn}
              </p>
              <p className="text-[10px] text-gray-600">
                {isAr
                  ? `${getStopById(myActiveTrip.pickupId).shortAr} ← ${getStopById(myActiveTrip.destinationId).shortAr}`
                  : `${getStopById(myActiveTrip.pickupId).shortEn} → ${getStopById(myActiveTrip.destinationId).shortEn}`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() =>
                  showToast(
                    `Calling passenger ${myActiveTrip.passengerPhone} (PRIV-FR-06).`,
                    `جاري الاتصال بالراكب ${myActiveTrip.passengerPhone} (PRIV-FR-06).`,
                    'success'
                  )
                }
                className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center gap-1"
              >
                <Phone className="w-3 h-3" aria-hidden="true" />
                <span>{isAr ? 'اتصال بالراكب' : 'Call Passenger'}</span>
              </button>

              {myActiveTrip.status === 'confirmed' ? (
                <button
                  type="button"
                  onClick={() => updatePrivateRideStatus(myActiveTrip.id, 'started')}
                  className="py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#2d2d2d] text-[#d6ae47] text-[10px] font-bold flex items-center justify-center gap-1"
                >
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>{isAr ? 'بدء الرحلة' : 'Start Ride'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updatePrivateRideStatus(myActiveTrip.id, 'completed')}
                  className="py-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[10px] font-bold flex items-center justify-center gap-1"
                >
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  <span>{isAr ? 'إنهاء الرحلة' : 'Complete Ride'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* AVAILABLE OPEN REQUESTS (PRIV-FR-03, 04) */}
        <div className={`space-y-1.5 ${hl('privdrv-requests')}`}>
          <p className="text-[10px] font-bold text-gray-500">
            {isAr ? `الطلبات المتاحة (${openRequests.length})` : `Available Requests (${openRequests.length})`}
          </p>

          {openRequests.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-3 text-center text-[11px] text-gray-500">
              {isAr ? 'لا توجد طلبات مفتوحة الآن — أرسل طلباً من شاشة الراكب!' : 'No open requests — create one on the Passenger Private slide!'}
            </div>
          ) : (
            openRequests.map((req) => {
              const draft = counterDraft[req.id] ?? req.proposedFare + 5;
              return (
                <div
                  key={req.id}
                  className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2 ${hl('privdrv-actions')}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-gray-900">
                        {isAr ? req.passengerNameAr : req.passengerNameEn}
                      </p>
                      <p className="text-[10px] text-gray-600">
                        {isAr
                          ? `${getStopById(req.pickupId).shortAr} ← ${getStopById(req.destinationId).shortAr}`
                          : `${getStopById(req.pickupId).shortEn} → ${getStopById(req.destinationId).shortEn}`}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[9px] text-gray-500 mt-0.5">
                        <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                        {req.scheduledTime}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold text-[#886717] bg-[#fefce8] border border-[#b8860b]/40 px-2 py-0.5 rounded-lg">
                      {req.proposedFare} {isAr ? 'ج.م' : 'EGP'}
                    </span>
                  </div>

                  {/* Accept / Counteroffer / Decline */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => driverAcceptPrivateRequest(req.id)}
                      className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center gap-1"
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>{isAr ? 'قبول' : 'Accept'}</span>
                    </button>

                    <div className="flex items-center rounded-lg border border-[#b8860b]/40 bg-[#fefce8] overflow-hidden">
                      <input
                        id={`counter-fare-${req.id}`}
                        name={`counterFare-${req.id}`}
                        type="number"
                        aria-label="Counteroffer EGP"
                        value={draft}
                        onChange={(e) =>
                          setCounterDraft((p) => ({ ...p, [req.id]: Number(e.target.value) }))
                        }
                        className="w-10 text-center text-[10px] font-bold bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => driverSendCounteroffer(req.id, draft)}
                        className="px-2 py-1.5 bg-[#886717] hover:bg-[#9a7520] text-white text-[10px] font-bold flex items-center gap-0.5"
                      >
                        <Banknote className="w-3 h-3" aria-hidden="true" />
                        <span>{isAr ? 'تفاوض' : 'Counter'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label="Decline request"
                      onClick={() => updatePrivateRideStatus(req.id, 'cancelled')}
                      className="h-7 w-7 rounded-lg bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-700 flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* CONCURRENCY GUARD DEMO (PRIV-FR-10, PRIV-NFR-03, PRIV-DR-04) */}
        <div className={`bg-gray-100 rounded-xl border border-dashed border-gray-300 p-2.5 space-y-1.5 ${hl('privdrv-lock')}`}>
          <p className="text-[10px] font-bold text-gray-700 flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
            {isAr ? 'اختبار منع تعارض الحجز (PRIV-FR-10)' : 'Concurrency Lock Guard (PRIV-FR-10)'}
          </p>
          {lockedRequests.slice(0, 2).map((req) => (
            <div
              key={req.id}
              className="bg-white/80 rounded-lg border border-gray-200 px-2 py-1.5 flex items-center justify-between gap-2 text-[10px]"
            >
              <div className="min-w-0">
                <p className="font-bold text-gray-600 truncate line-through">
                  {isAr ? req.passengerNameAr : req.passengerNameEn}
                </p>
                <p className="text-[9px] text-red-600 font-semibold">
                  {req.status === 'assigned_other'
                    ? isAr
                      ? 'محجوز لسائق آخر'
                      : 'Already Assigned'
                    : isAr
                    ? 'تم الإلغاء'
                    : 'Cancelled'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => driverAcceptPrivateRequest(req.id)}
                className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-200 hover:bg-red-100 text-gray-700 hover:text-red-700 text-[9px] font-bold"
              >
                <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                <span>{isAr ? 'جرب قبول' : 'Try Accept'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

