import React, { useState } from 'react';
import {
  Car,
  Check,
  X,
  Phone,
  Play,
  Flag,
  Banknote,
  Clock,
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
    showToast,
  } = useApp();

  const [counterDraft, setCounterDraft] = useState({});

  const myActiveTrip = privateRequests.find(
    (r) =>
      (r.status === 'confirmed' || r.status === 'started') &&
      (r.assignedDriverId === 'me-driver' || r.assignedDriverId === 'drv-priv-1')
  );

  const openRequests = privateRequests.filter(
    (r) => r.status === 'open' || r.status === 'counteroffer'
  );

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      <div className="svnu-hero-subtle text-white px-3.5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[#d6ae47] text-[#1f2933] flex items-center justify-center">
            <Car className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-bold">
              {isAr ? 'طلبات الملاكي القريبة منك' : 'Nearby Private Ride Requests'}
            </h2>
            <p className="text-[10px] text-[#d6ae47]">
              {isAr ? 'اقبل المشوار أو اقترح السعر المناسب لك' : 'Accept or suggest a fair price in one tap'}
            </p>
          </div>
        </div>
        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
          {isAr ? 'موثّق ✓' : 'Verified ✓'}
        </span>
      </div>

      <div className="p-2.5 space-y-2.5 flex-1">
        {myActiveTrip && (
          <div className="bg-white rounded-xl border-2 border-[#886717] p-3 shadow-md space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#886717] text-white">
                {myActiveTrip.status === 'started'
                  ? isAr
                    ? 'في الطريق الآن'
                    : 'Trip Underway'
                  : isAr
                  ? 'مشوارك الحالي'
                  : 'Confirmed Ride'}
              </span>
              <span className="text-xs font-extrabold text-[#886717]">
                {myActiveTrip.agreedFare} {isAr ? 'ج.م' : 'EGP'}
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
                    `Calling ${myActiveTrip.passengerNameEn}…`,
                    `جاري الاتصال بـ ${myActiveTrip.passengerNameAr}…`,
                    'success'
                  )
                }
                className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center gap-1"
              >
                <Phone className="w-3 h-3" aria-hidden="true" />
                <span>{isAr ? 'اتصل بالطالب' : 'Call Rider'}</span>
              </button>

              {myActiveTrip.status === 'confirmed' ? (
                <button
                  type="button"
                  onClick={() => updatePrivateRideStatus(myActiveTrip.id, 'started')}
                  className="py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#2d2d2d] text-[#d6ae47] text-[10px] font-bold flex items-center justify-center gap-1"
                >
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>{isAr ? 'ابدأ الرحلة' : 'Start Trip'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => updatePrivateRideStatus(myActiveTrip.id, 'completed')}
                  className="py-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[10px] font-bold flex items-center justify-center gap-1"
                >
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  <span>{isAr ? 'وصلنا بالسلامة' : 'Finish Trip'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <p className="text-[10px] font-bold text-gray-500">
            {isAr ? `طلبات متاحة الآن (${openRequests.length})` : `Students Looking for a Ride (${openRequests.length})`}
          </p>

          {openRequests.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center text-xs text-gray-500">
              {isAr
                ? 'تم قبول كل الطلبات المتاحة! جرّب إرسال طلب جديد من شاشة الملاكي.'
                : 'All rides claimed! Try requesting another car on the Private Car slide.'}
            </div>
          ) : (
            openRequests.map((req) => {
              const draft = counterDraft[req.id] ?? req.proposedFare + 5;
              return (
                <div
                  key={req.id}
                  className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2"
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

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => driverAcceptPrivateRequest(req.id)}
                      className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold flex items-center justify-center gap-1"
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>{isAr ? 'اقبل' : 'Accept'}</span>
                    </button>

                    <div className="flex items-center rounded-lg border border-[#b8860b]/40 bg-[#fefce8] overflow-hidden">
                      <input
                        id={`counter-fare-${req.id}`}
                        name={`counterFare-${req.id}`}
                        type="number"
                        aria-label="Suggest price EGP"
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
                        <span>{isAr ? 'اقترح' : 'Offer'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label="Skip request"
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
      </div>
    </div>
  );
}
