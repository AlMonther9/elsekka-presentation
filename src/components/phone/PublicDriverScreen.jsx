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
    publicRequests,
    myPublicDriver,
    setMyPublicDriver,
    activeTraceTarget,
    showToast,
  } = useApp();

  const [draftFrom, setDraftFrom] = useState(myPublicDriver.routeFrom);
  const [draftTo, setDraftTo] = useState(myPublicDriver.routeTo);

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  const underservedStops = Object.values(demandByStop)
    .filter((d) => d.needsVehicles)
    .sort((a, b) => b.seats - a.seats);

  const excludedCount = publicRequests.filter((r) => r.status !== 'active').length;

  const handlePreview = () => {
    if (draftFrom === draftTo) {
      showToast(
        'PUB-DR-02: Choose distinct start & destination stops.',
        'PUB-DR-02: يجب تحديد نقطة بداية ووجهة مختلفتين.',
        'error'
      );
      return;
    }
    setMyPublicDriver((p) => ({ ...p, routePreviewing: true }));
    showToast(
      'Route preview shown (dashed blue) before publishing (PUB-FR-10).',
      'معاينة المسار باللون الأزرق المتقطع قبل النشر (PUB-FR-10).',
      'gold'
    );
  };

  const handlePublishRoute = () => {
    if (draftFrom === draftTo) {
      showToast('PUB-DR-02: Valid start & destination required.', 'PUB-DR-02: اختر بداية ووجهة صالحتين.', 'error');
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
      'Route published & shared with all active Qena microbuses (PUB-FR-11)!',
      'تم نشر ومشاركة مسارك مع جميع سائقي الميكروباص النشطين (PUB-FR-11)!',
      'success'
    );
  };

  const adjustCapacity = (delta) => {
    const next = myPublicDriver.passengersOnboard + delta;
    if (next > myPublicDriver.maxCapacity) {
      showToast(
        `PUB-DR-08 Violation: Cannot exceed max capacity (${myPublicDriver.maxCapacity} passengers)!`,
        `حظر PUB-DR-08: لا يمكن تجاوز السعة القصوى للميكروباص (${myPublicDriver.maxCapacity} راكب)!`,
        'error'
      );
      return;
    }
    if (next < 0) return;
    setMyPublicDriver((p) => ({ ...p, passengersOnboard: next }));
  };

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* Header + GPS Toggle (PUB-FR-03, PUB-DR-07) */}
      <div className="svnu-hero-subtle text-white px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-[#d6ae47]" aria-hidden="true" />
          <div>
            <h2 className="text-[11px] font-bold">
              {isAr ? 'سائق الميكروباص — الخريطة الحرارية' : 'Public Driver • Heat Map'}
            </h2>
            <p className="text-[9px] text-gray-300">
              {isAr
                ? `يُحسب بعدد الركاب • مستبعد: ${excludedCount} غير نشط`
                : `By headcount • Excluded: ${excludedCount} inactive`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const nextGps = !myPublicDriver.gpsEnabled;
            setMyPublicDriver((p) => ({ ...p, gpsEnabled: nextGps }));
            showToast(
              nextGps
                ? 'GPS Live (updates every 10s — PUB-NFR-02). Visible on map.'
                : 'GPS Off — hidden from active vehicles (PUB-DR-07).',
              nextGps
                ? 'GPS مفعل (تحديث كل 10 ثوانٍ — PUB-NFR-02).'
                : 'GPS مغلق — تم إخفاء مركبتك من الخريطة (PUB-DR-07).',
              nextGps ? 'success' : 'amber'
            );
          }}
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold border transition-colors ${
            myPublicDriver.gpsEnabled
              ? 'bg-emerald-600/20 text-emerald-300 border-emerald-400/50'
              : 'bg-red-600/20 text-red-200 border-red-400/50'
          } ${hl('pubdrv-gps')}`}
        >
          <Radio className="w-3 h-3" aria-hidden="true" />
          <span>{myPublicDriver.gpsEnabled ? 'GPS ON' : 'GPS OFF'}</span>
        </button>
      </div>

      <div className="p-2.5 space-y-2 flex-1">
        {/* Live Demand Heat Map (PUB-FR-02, 04..08) */}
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
          highlightTarget={
            activeTraceTarget === 'pubdrv-heat' || activeTraceTarget === 'pubdrv-map'
          }
        />

        {/* Underserved Areas Alert (PUB-FR-13, PUB-DR-06) */}
        <div
          className={`rounded-xl border p-2 flex items-center justify-between gap-2 ${
            underservedStops.length > 0
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          } ${hl('pubdrv-underserved')}`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold truncate">
                {underservedStops.length > 0
                  ? isAr
                    ? `منطقة تحتاج ميكروباص: ${getStopById(underservedStops[0].stopId).shortAr} (${underservedStops[0].seats} راكب)`
                    : `Needs Bus: ${getStopById(underservedStops[0].stopId).shortEn} (${underservedStops[0].seats} riders)`
                  : isAr
                  ? 'التغطية متوازنة في جميع المحطات'
                  : 'All zones balanced with microbuses'}
              </p>
              <p className="text-[9px] opacity-80">
                {isAr ? 'مقارنة الطلب بعدد المركبات المتاحة (PUB-FR-13)' : 'Demand vs. active supply (PUB-FR-13)'}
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
                  `Route redirected to ${getStopById(target).shortEn} & shared!`,
                  `تم توجيه مسارك إلى ${getStopById(target).shortAr} ومشاركته!`,
                  'success'
                );
              }}
              className="shrink-0 px-2 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold"
            >
              {isAr ? 'توجّه لهنا' : 'Head Here'}
            </button>
          )}
        </div>

        {/* Route Selection -> Preview -> Publish/Share (PUB-FR-09..12, PUB-DR-02) */}
        <div className={`bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-2 ${hl('pubdrv-route')}`}>
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-gray-800 flex items-center gap-1">
              <Route className="w-3.5 h-3.5 text-[#886717]" aria-hidden="true" />
              {isAr ? 'مشاركة المسار المخطط (PUB-FR-09..12)' : 'Plan & Share Route (PUB-FR-09..12)'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              id="pubdrv-route-from"
              name="routeFrom"
              aria-label="Route start"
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
              aria-label="Route destination"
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
              <span>{isAr ? 'معاينة المسار' : 'Preview Route'}</span>
            </button>
            <button
              type="button"
              onClick={handlePublishRoute}
              className="py-1.5 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-[10px] font-bold flex items-center justify-center gap-1"
            >
              <Share2 className="w-3 h-3" aria-hidden="true" />
              <span>{isAr ? 'نشر ومشاركة' : 'Publish & Share'}</span>
            </button>
          </div>
        </div>

        {/* Capacity Guard (PUB-DR-08) */}
        <div className={`bg-white rounded-xl border border-gray-200 px-2.5 py-2 shadow-sm flex items-center justify-between ${hl('pubdrv-capacity')}`}>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#886717]" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-bold text-gray-900">
                {isAr ? 'سعة الميكروباص (PUB-DR-08)' : 'Microbus Capacity (PUB-DR-08)'}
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
              aria-label="Board passenger"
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

