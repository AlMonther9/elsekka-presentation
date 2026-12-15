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
      {/* Clean Header */}
      <div className="bg-white border-b border-gray-200 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-6 w-6 rounded-md bg-[#886717] text-white flex items-center justify-center">
            <Car className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="text-xs font-bold text-gray-900">
            {isAr ? 'ملاكي — اختر سعرك' : 'Private Car • Your Price'}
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
          <span>{isAr ? 'ميكروباص' : 'Microbus'}</span>
        </button>
      </div>

      <div className="p-2.5 space-y-2 flex-1">
        <QenaMap
          mode="passenger"
          compact
          pickupId={isConfirmed ? activeReq.pickupId : pickupId}
          destinationId={isConfirmed ? activeReq.destinationId : destId}
          onSelectStop={!isConfirmed ? handleMapSelect : undefined}
          showDriverTracking={isConfirmed}
        />

        {isConfirmed ? (
          <div className="bg-white rounded-xl border-2 border-[#886717] p-3 shadow-md space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                {activeReq.status === 'started'
                  ? isAr
                    ? 'في الطريق للجامعة'
                    : 'On the Way!'
                  : isAr
                  ? 'السائق في طريقه إليك'
                  : 'Driver Heading to You'}
              </span>
              <span className="text-xs font-extrabold text-[#886717]">
                {activeReq.agreedFare} {isAr ? 'ج.م' : 'EGP'}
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
                    `Calling ${activeReq.driverNameEn}…`,
                    `جاري الاتصال بـ ${activeReq.driverNameAr}…`,
                    'success'
                  )
                }
                className="py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center gap-1"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'اتصل بالسائق' : 'Call Driver'}</span>
              </button>
              <button
                type="button"
                onClick={() => updatePrivateRideStatus(activeReq.id, 'cancelled')}
                className="py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold"
              >
                {isAr ? 'إلغاء المشوار' : 'Cancel Ride'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <div>
                  <label htmlFor="priv-from" className="block text-[9px] font-bold text-gray-500">
                    {isAr ? 'أنت فين؟' : 'Pickup'}
                  </label>
                  <select
                    id="priv-from"
                    name="pickupStop"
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
                    {isAr ? 'رايح فين؟' : 'Going To'}
                  </label>
                  <select
                    id="priv-to"
                    name="destinationStop"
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
                    aria-label={isAr ? 'السعر المناسب لك' : 'Your price in EGP'}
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
                  {isAr ? 'ابحث عن عربية بالسعر ده' : 'Find Nearby Drivers'}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-2.5 py-1.5 text-[10px] text-gray-600 border border-gray-200">
              <Lock className="w-3 h-3 text-[#886717] shrink-0" aria-hidden="true" />
              <span className="font-semibold">
                {isAr
                  ? 'رقم هاتفك مخفي تماماً حتى تختار سائقك بنفسك'
                  : 'Your phone number stays private until you pick a driver'}
              </span>
            </div>

            {activeReq && activeReq.counteroffers && activeReq.counteroffers.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold text-gray-500 flex items-center justify-between">
                  <span>{isAr ? 'عروض السائقين القريبين منك' : 'Drivers Ready Nearby'}</span>
                  <span className="text-[#886717]">
                    {isAr ? 'اختار العرض الأنسب' : 'Pick your favorite'}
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
                              {isAr ? 'سعر مقترح' : 'New Price'}
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-gray-500 truncate">
                          {isAr ? offer.vehicleAr : offer.vehicleEn} • {offer.etaMin} {isAr ? 'د' : 'min'}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-xs font-extrabold text-[#886717] me-1">
                          {offer.fare} {isAr ? 'ج.م' : 'EGP'}
                        </span>
                        <button
                          type="button"
                          onClick={() => acceptDriverOffer(activeReq.id, offer.id)}
                          aria-label={isAr ? 'قبول السائق' : 'Pick driver'}
                          className="h-7 w-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => declineDriverOffer(activeReq.id, offer.id)}
                          aria-label={isAr ? 'تخطي' : 'Skip offer'}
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
