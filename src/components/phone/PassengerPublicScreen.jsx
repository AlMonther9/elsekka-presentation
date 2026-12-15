import React, { useState } from 'react';
import {
  Bus,
  Users,
  Minus,
  Plus,
  BellRing,
  CheckCircle2,
  XCircle,
  Flame,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { QENA_STOPS, getStopById } from '../../data/qenaLocations.js';
import QenaMap from '../QenaMap.jsx';

export default function PassengerPublicScreen() {
  const {
    isAr,
    publicRequests,
    myPublicReqId,
    createPublicRequest,
    completePublicRequest,
    cancelPublicRequest,
    publicDrivers,
    demandByStop,
    activeTraceTarget,
    setFreePlay,
    setPhoneScreen,
  } = useApp();

  const [pickupId, setPickupId] = useState('elsaa');
  const [destId, setDestId] = useState('svnu');
  const [seats, setSeats] = useState(3);

  const myActiveReq = publicRequests.find((r) => r.id === myPublicReqId && r.status === 'active');
  const activeMicrobuses = publicDrivers.filter((d) => d.gpsEnabled);
  const stopDemand = demandByStop[pickupId];
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Header */}
      <div className="svnu-hero-subtle text-white px-3.5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[#d6ae47] text-[#1f2933] flex items-center justify-center">
            <Bus className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xs font-bold">
              {isAr ? 'رحلة ميكروباص (Public Ride)' : 'Public Microbus Ride'}
            </h2>
            <p className="text-[10px] text-[#d6ae47]">
              {isAr ? 'مرتبطة لحظياً بالخريطة الحرارية' : 'Live-linked to Driver Heat Map'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setFreePlay(true);
            setPhoneScreen('pub-driver');
          }}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold bg-white/10 text-[#d6ae47] border border-[#d6ae47]/40 hover:bg-white/20"
        >
          <Flame className="w-3 h-3" aria-hidden="true" />
          <span>{isAr ? 'شوف الحرارة' : 'View HeatMap'}</span>
        </button>
      </div>

      <div className="p-2.5 space-y-2 flex-1">
        <QenaMap
          mode="passenger"
          compact
          pickupId={myActiveReq ? myActiveReq.pickupId : pickupId}
          destinationId={myActiveReq ? myActiveReq.destinationId : destId}
          onSelectStop={!myActiveReq ? (id) => setPickupId(id) : undefined}
          showDriverTracking={Boolean(myActiveReq)}
        />

        {/* WAITING SCREEN + "تمام" Boarding Confirmation (elsekka.docx §5.4 + PASS-FR-13, 14) */}
        {myActiveReq ? (
          <div className={`bg-white rounded-xl border-2 border-[#b8860b] p-3 shadow-md space-y-2.5 ${hl('pub-waiting')}`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#886717] bg-[#886717]/10 px-2 py-0.5 rounded-full">
                <BellRing className="w-3 h-3 animate-bounce" aria-hidden="true" />
                {isAr ? 'جاري الانتظار — ظاهر للسائقين' : 'Waiting — Live on Heat Map'}
              </span>
              <span className="text-[11px] font-extrabold text-gray-900">
                {myActiveReq.seats} {isAr ? 'مقاعد' : 'Seats'}
              </span>
            </div>

            <div className="bg-[#fefce8] border border-[#b8860b]/30 rounded-lg p-2.5 text-center space-y-1">
              <p className="text-xs font-bold text-gray-900 flex items-center justify-center gap-1.5">
                <span>{isAr ? getStopById(myActiveReq.pickupId).shortAr : getStopById(myActiveReq.pickupId).shortEn}</span>
                <ArrowIcon className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
                <span>{isAr ? getStopById(myActiveReq.destinationId).shortAr : getStopById(myActiveReq.destinationId).shortEn}</span>
              </p>
              <p className="text-[10px] text-gray-600">
                {isAr
                  ? `إجمالي الطلب الآن في محطتك: ${demandByStop[myActiveReq.pickupId]?.seats || 0} طالب • أقرب ميكروباص خلال 3 دقائق`
                  : `Total demand at your stop now: ${demandByStop[myActiveReq.pickupId]?.seats || 0} students • Nearest bus ~3 min`}
              </p>
            </div>

            {/* "تمام" Boarding Confirmation Button */}
            <button
              type="button"
              onClick={() => completePublicRequest(myActiveReq.id)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {isAr ? 'تمام — ركبت الميكروباص (تحديث الطلب)' : 'Tamam (تمام) — I Boarded! Update Heat Map'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => cancelPublicRequest(myActiveReq.id)}
              className="w-full py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold flex items-center justify-center gap-1"
            >
              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'إلغاء الطلب (PASS-FR-13)' : 'Cancel Request (PASS-FR-13)'}</span>
            </button>
          </div>
        ) : (
          <>
            {/* Pickup + Destination + Seat Quantity (PASS-FR-08) */}
            <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <div>
                  <label htmlFor="pub-from" className="block text-[9px] font-bold text-gray-500">
                    {isAr ? 'محطة الانتظار' : 'My Qena Stop'}
                  </label>
                  <select
                    id="pub-from"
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
                  <label htmlFor="pub-to" className="block text-[9px] font-bold text-gray-500">
                    {isAr ? 'الوجهة' : 'Destination'}
                  </label>
                  <select
                    id="pub-to"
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

              {/* Seat Quantity Selector (PASS-FR-08 -> feeds PUB-FR-07) */}
              <div className={`flex items-center justify-between bg-[#fefce8] border border-[#b8860b]/35 rounded-lg px-2.5 py-1.5 ${hl('pub-seats')}`}>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#886717]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold text-gray-900">
                      {isAr ? 'عدد المقاعد المطلوبة' : 'Seats Needed'}
                    </p>
                    <p className="text-[9px] text-gray-600">
                      {isAr
                        ? `الطلب الحالي بالمحطة: ${stopDemand?.seats || 0} راكب`
                        : `Current stop demand: ${stopDemand?.seats || 0} riders`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease seats"
                    onClick={() => setSeats((s) => Math.max(1, s - 1))}
                    className="h-6 w-6 rounded-md bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:border-[#886717]"
                  >
                    <Minus className="w-3 h-3" aria-hidden="true" />
                  </button>
                  <span className="w-5 text-center text-xs font-extrabold text-[#886717]">{seats}</span>
                  <button
                    type="button"
                    aria-label="Increase seats"
                    onClick={() => setSeats((s) => Math.min(6, s + 1))}
                    className="h-6 w-6 rounded-md bg-[#886717] text-white flex items-center justify-center hover:bg-[#9a7520]"
                  >
                    <Plus className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Need a Ride Primary CTA (PASS-FR-07) */}
              <button
                type="button"
                onClick={() => createPublicRequest(pickupId, destId, seats)}
                className={`w-full py-2.5 rounded-xl bg-[#d6ae47] hover:bg-[#c49d35] text-[#1f2933] text-xs font-extrabold shadow-sm transition-colors flex items-center justify-center gap-1.5 ${hl('pub-need-ride')}`}
              >
                <Bus className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isAr
                    ? `Need a Ride — أحتاج ميكروباص (${seats} مقاعد)`
                    : `Need a Ride (${seats} ${seats === 1 ? 'Seat' : 'Seats'})`}
                </span>
              </button>
            </div>

            {/* Available Public Vehicles & Estimated Fares (PASS-FR-09, PASS-DR-03) */}
            <div className={`space-y-1 ${hl('pub-vehicles')}`}>
              <p className="text-[10px] font-bold text-gray-500">
                {isAr ? 'الميكروباصات المتاحة والأجرة التقديرية (PASS-FR-09)' : 'Nearby Microbuses & Est. Fares (PASS-FR-09)'}
              </p>
              {activeMicrobuses.slice(0, 2).map((bus) => (
                <div
                  key={bus.id}
                  className="bg-white rounded-lg border border-gray-200 px-2.5 py-1.5 flex items-center justify-between text-[10px]"
                >
                  <div>
                    <p className="font-bold text-gray-900">
                      {isAr ? bus.vehicleAr : bus.vehicleEn} • <span className="text-[#886717]">{bus.plate}</span>
                    </p>
                    <p className="text-gray-500">
                      {isAr
                        ? `متاح ${bus.maxCapacity - bus.currentPassengers} مقاعد • يصل خلال ${bus.etaMin} د`
                        : `${bus.maxCapacity - bus.currentPassengers} seats free • ETA ${bus.etaMin} min`}
                    </p>
                  </div>
                  <span className="font-extrabold text-[#886717] bg-[#886717]/10 px-2 py-0.5 rounded-md">
                    {bus.fare} {isAr ? 'ج.م' : 'EGP'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

