import React, { useState } from 'react';
import {
  Car,
  Bus,
  Phone,
  Lock,
  Check,
  X,
  Banknote,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { QENA_STOPS, getStopById } from '../../data/qenaLocations.js';
import QenaMap from '../QenaMap.jsx';

export default function PassengerPrivateScreen() {
  const {
    isAr,
    privateRequests,
    myPrivateReqId,
    createPrivateRequest,
    acceptDriverOffer,
    declineDriverOffer,
    updatePrivateRideStatus,
    activeTraceTarget,
    showToast,
    setFreePlay,
    setPhoneScreen,
  } = useApp();

  const [pickupId, setPickupId] = useState('elsaa');
  const [destId, setDestId] = useState('svnu');
  const [fareInput, setFareInput] = useState(30);
  const [selectingField, setSelectingField] = useState('pickup');

  const activeReq = privateRequests.find((r) => r.id === myPrivateReqId) || privateRequests[0];
  const isConfirmed =
    activeReq && (activeReq.status === 'confirmed' || activeReq.status === 'started');

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  const handleMapSelect = (stopId) => {
    if (selectingField === 'pickup') {
      setPickupId(stopId);
      setSelectingField('dest');
    } else {
      setDestId(stopId);
      setSelectingField('pickup');
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Mode Switch Header (PASS-FR-03) */}
      <div className={`bg-white border-b border-gray-200 px-3 py-2 flex items-center justify-between ${hl('pass-mode')}`}>
        <div className="flex items-center gap-1.5">
          <span className="h-6 w-6 rounded-md bg-[#886717] text-white flex items-center justify-center">
            <Car className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="text-xs font-bold text-gray-900">
            {isAr ? 'رحلة خاصة (ملاكي)' : 'Private Ride (inDrive)'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setFreePlay(true);
            setPhoneScreen('pass-public');
          }}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-gray-100 hover:bg-[#886717]/10 text-gray-700 hover:text-[#886717]"
        >
          <Bus className="w-3 h-3" aria-hidden="true" />
          <span>{isAr ? 'تحويل لميكروباص' : 'Switch to Public'}</span>
        </button>
      </div>

      <div className="p-2.5 space-y-2 flex-1">
        {/* Interactive Qena / SVNU Map (PASS-FR-02, 12) */}
        <QenaMap
          mode="passenger"
          compact
          pickupId={isConfirmed ? activeReq.pickupId : pickupId}
          destinationId={isConfirmed ? activeReq.destinationId : destId}
          onSelectStop={!isConfirmed ? handleMapSelect : undefined}
          showDriverTracking={isConfirmed}
          highlightTarget={activeTraceTarget === 'pass-map'}
        />

        {/* If Confirmed -> Assigned Driver Card (PASS-FR-10, 11, 12, PASS-NFR-02, PASS-DR-06, 07) */}
        {isConfirmed ? (
          <div className={`bg-white rounded-xl border-2 border-[#886717] p-3 shadow-md space-y-2.5 ${hl('pass-assigned')}`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                {activeReq.status === 'started'
                  ? isAr
                    ? 'الرحلة جارية الآن'
                    : 'Ride In Progress'
                  : isAr
                  ? 'تم تعيين سائق واحد مؤكد'
                  : '1 Driver Assigned • Confirmed'}
              </span>
              <span className="text-xs font-extrabold text-[#886717]">
                {activeReq.agreedFare} {isAr ? 'ج.م' : 'EGP'} 🔒
              </span>
            </div>

            <div className="flex items-center justify-between bg-[#fefce8] rounded-lg p-2 border border-[#b8860b]/30">
              <div>
                <p className="text-xs font-bold text-gray-900">
                  {isAr ? activeReq.driverNameAr : activeReq.driverNameEn}
                </p>
                <p className="text-[10px] text-gray-600">
                  {isAr ? activeReq.driverVehicleAr : activeReq.driverVehicleEn} • {activeReq.driverPlate}
                </p>
              </div>
              <Navigation className="w-4 h-4 text-[#886717] animate-pulse" aria-hidden="true" />
            </div>

            <div className="text-[10px] text-gray-600 flex items-center justify-between">
              <span>
                {isAr
                  ? `${getStopById(activeReq.pickupId).shortAr} ← ${getStopById(activeReq.destinationId).shortAr}`
                  : `${getStopById(activeReq.pickupId).shortEn} → ${getStopById(activeReq.destinationId).shortEn}`}
              </span>
              <span className="font-mono text-[#886717] font-bold" dir="ltr">
                {activeReq.driverPhone}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  showToast(
                    `Calling ${activeReq.driverNameEn} (${activeReq.driverPhone}) — unlocked post-confirmation (PASS-FR-11).`,
                    `جاري الاتصال بـ ${activeReq.driverNameAr} — متاح بعد التأكيد فقط (PASS-FR-11).`,
                    'success'
                  )
                }
                className={`py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center gap-1 ${hl('pass-call')}`}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'اتصال بالسائق' : 'Call Driver'}</span>
              </button>
              <button
                type="button"
                onClick={() => updatePrivateRideStatus(activeReq.id, 'cancelled')}
                className="py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold"
              >
                {isAr ? 'إلغاء الرحلة' : 'Cancel Ride'}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Pickup / Dest / Fare Proposal Controls (PASS-FR-04) */}
            <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2 ${hl('pass-fare')}`}>
              <div className="grid grid-cols-2 gap-1.5">
                <div>
                  <label htmlFor="priv-from" className="block text-[9px] font-bold text-gray-500">
                    {isAr ? 'من (الانطلاق)' : 'Pickup'}
                  </label>
                  <select
                    id="priv-from"
                    value={pickupId}
                    onChange={(e) => setPickupId(e.target.value)}
                    className="w-full h-7 px-1.5 rounded-lg border border-gray-300 text-[10px] font-bold bg-white"
                  >
                    {QENA_STOPS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isAr ? s.shortAr : s.shortEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="priv-to" className="block text-[9px] font-bold text-gray-500">
                    {isAr ? 'إلى (الوجهة)' : 'Destination'}
                  </label>
                  <select
                    id="priv-to"
                    value={destId}
                    onChange={(e) => setDestId(e.target.value)}
                    className="w-full h-7 px-1.5 rounded-lg border border-gray-300 text-[10px] font-bold bg-white"
                  >
                    {QENA_STOPS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {isAr ? s.shortAr : s.shortEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-1 bg-[#fefce8] border border-[#b8860b]/40 rounded-lg px-2 h-8">
                  <Banknote className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
                  <input
                    id="priv-proposed-fare"
                    name="proposedFare"
                    type="number"
                    min={15}
                    max={150}
                    aria-label={isAr ? 'السعر المقترح' : 'Proposed fare in EGP'}
                    value={fareInput}
                    onChange={(e) => setFareInput(e.target.value)}
                    className="w-11 bg-transparent text-xs font-extrabold text-gray-900 text-center focus:outline-none"
                  />
                  <span className="text-[10px] font-bold text-[#886717]">{isAr ? 'ج.م' : 'EGP'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => createPrivateRequest(pickupId, destId, fareInput)}
                  className="flex-1 h-8 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[11px] font-bold shadow-sm transition-colors"
                >
                  {isAr ? 'ابحث عن سائق ملاكي' : 'Propose Fare & Search'}
                </button>
              </div>
            </div>

            {/* Privacy Gate Notice before Confirmation (PASS-NFR-02, PASS-DR-07) */}
            <div className={`flex items-center justify-between bg-gray-100 rounded-lg px-2.5 py-1.5 text-[10px] text-gray-600 border border-gray-200 ${hl('pass-call')}`}>
              <span className="flex items-center gap-1 font-semibold">
                <Lock className="w-3 h-3 text-[#886717]" aria-hidden="true" />
                {isAr ? 'أرقام الهاتف مخفية حتى تأكيد الرحلة' : 'Phone numbers hidden until confirmation'}
              </span>
              <span className="font-mono text-[9px] font-bold text-[#886717]">PASS-NFR-02</span>
            </div>

            {/* Live Driver Offers & Counteroffers (PASS-FR-05, 06, DR-04, 05) */}
            {activeReq && activeReq.counteroffers && activeReq.counteroffers.length > 0 && (
              <div className={`space-y-1.5 ${hl('pass-offers')}`}>
                <p className="text-[10px] font-bold text-gray-500 flex items-center justify-between">
                  <span>{isAr ? 'عروض السائقين المعتمدين' : 'Approved Driver Offers'}</span>
                  <span className="text-[#886717]">
                    {isAr ? 'اختر عرضاً للتأكيد' : 'Accept 1 to lock ride'}
                  </span>
                </p>
                {activeReq.counteroffers
                  .filter((o) => o.status !== 'rejected')
                  .map((offer) => (
                    <div
                      key={offer.id}
                      className="bg-white rounded-xl border border-gray-200 p-2 shadow-sm flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="text-[11px] font-bold text-gray-900 truncate">
                            {isAr ? offer.driverNameAr : offer.driverNameEn}
                          </p>
                          {offer.isCounter && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                              {isAr ? 'عرض مقابل' : 'Counter'}
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-gray-500 truncate">
                          {isAr ? offer.vehicleAr : offer.vehicleEn} • {offer.etaMin}m
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-xs font-extrabold text-[#886717] me-1">
                          {offer.fare} {isAr ? 'ج.م' : 'EGP'}
                        </span>
                        <button
                          type="button"
                          onClick={() => acceptDriverOffer(activeReq.id, offer.id)}
                          aria-label={isAr ? 'قبول العرض' : 'Accept offer'}
                          className="h-7 w-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => declineDriverOffer(activeReq.id, offer.id)}
                          aria-label={isAr ? 'رفض العرض' : 'Decline offer'}
                          className="h-7 w-7 rounded-lg bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-700 flex items-center justify-center"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

