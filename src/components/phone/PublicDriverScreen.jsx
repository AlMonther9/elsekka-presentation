import React, { useState } from 'react';
import {
  Flame,
  Radio,
  Route,
  Users,
  AlertTriangle,
  Share2,
  Eye,
  Plus,
  Minus,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { QENA_STOPS, getStopById } from '../../data/qenaLocations.js';
import QenaMap from '../QenaMap.jsx';

export default function PublicDriverScreen() {
  const {
    isAr,
    demandByStop,
    myPublicDriver,
    setMyPublicDriver,
    showToast,
  } = useApp();

  const [draftFrom, setDraftFrom] = useState(myPublicDriver.routeFrom);
  const [draftTo, setDraftTo] = useState(myPublicDriver.routeTo);

  const underservedStops = Object.values(demandByStop)
    .filter((d) => d.needsVehicles)
    .sort((a, b) => b.seats - a.seats);

  const handlePreview = () => {
    if (draftFrom === draftTo) {
      showToast('Pick two different stops for your route.', 'اختر نقطة انطلاق مختلفة عن الوجهة.', 'amber');
      return;
    }
    setMyPublicDriver((p) => ({ ...p, routePreviewing: true }));
    showToast('Previewing your route on the map.', 'معاينة خط السير على الخريطة قبل النشر.', 'gold');
  };

  const handlePublishRoute = () => {
    if (draftFrom === draftTo) {
      showToast('Pick two different stops first.', 'اختر بداية ووجهة مختلفتين أولاً.', 'amber');
      return;
    }
    setMyPublicDriver((p) => ({
      ...p,
      routeFrom: draftFrom,
      routeTo: draftTo,
      routePublished: true,
      routePreviewing: false,
    }));
    showToast(
      'Route shared! Other microbus drivers now see where you’re heading.',
      'تمت مشاركة خط سيرك! باقي السائقين يرون الآن المنطقة التي تتجه إليها.',
      'success'
    );
  };

  const adjustCapacity = (delta) => {
    const next = myPublicDriver.passengersOnboard + delta;
    if (next > myPublicDriver.maxCapacity) {
      showToast(
        `Microbus is full (${myPublicDriver.maxCapacity}/${myPublicDriver.maxCapacity} seats)!`,
        `الميكروباص مكتمل العدد (${myPublicDriver.maxCapacity}/${myPublicDriver.maxCapacity} راكب)!`,
        'amber'
      );
      return;
    }
    if (next < 0) return;
    setMyPublicDriver((p) => ({ ...p, passengersOnboard: next }));
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Friendly Driver Header */}
      <div className="svnu-hero-subtle text-white px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-[#d6ae47]" aria-hidden="true" />
          <div>
            <h2 className="text-[11px] font-bold">
              {isAr ? 'خريطة زحام الطلاب — للميكروباص' : 'Live Student Crowd Map'}
            </h2>
            <p className="text-[9px] text-gray-300">
              {isAr ? 'شوف أكتر المحطات اللي فيها ركاب دلوقتي' : 'See where students are waiting right now'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const nextGps = !myPublicDriver.gpsEnabled;
            setMyPublicDriver((p) => ({ ...p, gpsEnabled: nextGps }));
            showToast(
              nextGps ? 'You are now visible on the map.' : 'You went offline from the map.',
              nextGps ? 'موقعك ظاهر الآن للركاب وباقي السائقين.' : 'تم إخفاء موقعك مؤقتاً من الخريطة.',
              nextGps ? 'success' : 'amber'
            );
          }}
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold border transition-colors ${
            myPublicDriver.gpsEnabled
              ? 'bg-emerald-600/20 text-emerald-300 border-emerald-400/50'
              : 'bg-red-600/20 text-red-200 border-red-400/50'
          }`}
        >
          <Radio className="w-3 h-3" aria-hidden="true" />
          <span>{myPublicDriver.gpsEnabled ? (isAr ? 'متاح' : 'Online') : (isAr ? 'مخفي' : 'Offline')}</span>
        </button>
      </div>

      <div className="p-2.5 space-y-2 flex-1">
        <QenaMap
          mode="heatmap"
          compact
          publishedRoute={
            myPublicDriver.routePublished
              ? { from: myPublicDriver.routeFrom, to: myPublicDriver.routeTo }
              : null
          }
          previewRoute={
            myPublicDriver.routePreviewing ? { from: draftFrom, to: draftTo } : null
          }
          onSelectStop={(id) => {
            setDraftTo(id);
            setMyPublicDriver((p) => ({ ...p, routePreviewing: true }));
          }}
        />

        {/* High-Demand Tip */}
        <div
          className={`rounded-xl border p-2 flex items-center justify-between gap-2 ${
            underservedStops.length > 0
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold truncate">
                {underservedStops.length > 0
                  ? isAr
                    ? `زحام في ${getStopById(underservedStops[0].stopId).shortAr}: ${underservedStops[0].seats} طالب مستني!`
                    : `Busy Stop: ${getStopById(underservedStops[0].stopId).shortEn} (${underservedStops[0].seats} waiting!)`
                  : isAr
                  ? 'كل المحطات مغطاة بشكل ممتاز الآن'
                  : 'All stops are well covered right now'}
              </p>
              <p className="text-[9px] opacity-80">
                {isAr ? 'اتجه لهنا عشان تملى أسرع' : 'Head here to fill your bus faster'}
              </p>
            </div>
          </div>
          {underservedStops.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const target = underservedStops[0].stopId;
                setDraftTo(target);
                setMyPublicDriver((p) => ({
                  ...p,
                  routeFrom: p.currentStopId,
                  routeTo: target,
                  routePublished: true,
                  routePreviewing: false,
                }));
                showToast(
                  `Great! Heading to ${getStopById(target).shortEn} — other drivers notified.`,
                  `ممتاز! تم توجيه خط سيرك إلى ${getStopById(target).shortAr} وإبلاغ باقي السائقين.`,
                  'success'
                );
              }}
              className="shrink-0 px-2 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold"
            >
              {isAr ? 'رايح لهنا' : 'Go Here'}
            </button>
          )}
        </div>

        {/* Share My Route */}
        <div className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2">
          <span className="text-[10px] font-bold text-gray-800 flex items-center gap-1">
            <Route className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
            {isAr ? 'شارك خط سيرك مع باقي الميكروباصات' : 'Share Where You’re Heading'}
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              id="pubdrv-route-from"
              name="routeFrom"
              aria-label="Starting stop"
              value={draftFrom}
              onChange={(e) => setDraftFrom(e.target.value)}
              className="h-7 px-1.5 rounded-lg border border-gray-300 text-[10px] font-bold bg-white"
            >
              {QENA_STOPS.map((s) => (
                <option key={s.id} value={s.id}>
                  {isAr ? `من: ${s.shortAr}` : `From: ${s.shortEn}`}
                </option>
              ))}
            </select>
            <select
              id="pubdrv-route-to"
              name="routeTo"
              aria-label="Destination stop"
              value={draftTo}
              onChange={(e) => setDraftTo(e.target.value)}
              className="h-7 px-1.5 rounded-lg border border-gray-300 text-[10px] font-bold bg-white"
            >
              {QENA_STOPS.map((s) => (
                <option key={s.id} value={s.id}>
                  {isAr ? `إلى: ${s.shortAr}` : `To: ${s.shortEn}`}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={handlePreview}
              className="py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <Eye className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'شوف الطريق' : 'Preview'}</span>
            </button>
            <button
              type="button"
              onClick={handlePublishRoute}
              className="py-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <Share2 className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'انشر خط السير' : 'Share Route'}</span>
            </button>
          </div>
        </div>

        {/* Seats Counter */}
        <div className="bg-white rounded-xl border border-gray-200 px-2.5 py-2 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#886717]" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-bold text-gray-900">
                {isAr ? 'الركاب في العربية الآن' : 'Seats Filled on Bus'}
              </p>
              <div className="w-28 h-1.5 rounded-full bg-gray-200 overflow-hidden mt-0.5">
                <div
                  className={`h-full transition-all ${
                    myPublicDriver.passengersOnboard >= myPublicDriver.maxCapacity
                      ? 'bg-red-600'
                      : 'bg-[#886717]'
                  }`}
                  style={{
                    width: `${(myPublicDriver.passengersOnboard / myPublicDriver.maxCapacity) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Remove passenger"
              onClick={() => adjustCapacity(-1)}
              className="h-6 w-6 rounded-md bg-gray-100 border border-gray-300 flex items-center justify-center"
            >
              <Minus className="w-3 h-3" aria-hidden="true" />
            </button>
            <span className="text-xs font-extrabold text-gray-900 min-w-[34px] text-center" dir="ltr">
              {myPublicDriver.passengersOnboard}/{myPublicDriver.maxCapacity}
            </span>
            <button
              type="button"
              aria-label="Add passenger"
              onClick={() => adjustCapacity(1)}
              className="h-6 w-6 rounded-md bg-[#886717] text-white flex items-center justify-center"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
