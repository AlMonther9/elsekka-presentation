import React from 'react';
import { QENA_STOPS, QENA_ROADS, getStopById } from '../data/qenaLocations.js';
import { useApp } from '../context/AppContext.jsx';

export default function QenaMap({
  mode = 'passenger', // 'passenger' | 'heatmap' | 'preview'
  pickupId = 'elsaa',
  destinationId = 'svnu',
  onSelectStop,
  showDriverTracking = false,
  publishedRoute = null, // { from, to }
  previewRoute = null, // { from, to }
  compact = false,
  highlightTarget = null,
}) {
  const { isAr, demandByStop, publicDrivers, myPublicDriver } = useApp();

  const pickup = getStopById(pickupId);
  const dest = getStopById(destinationId);

  const heatColor = (level) => {
    if (level === 'high') return { fill: '#dc2626', ring: '#ef4444', badge: '#991b1b' };
    if (level === 'medium') return { fill: '#d97706', ring: '#f59e0b', badge: '#92400e' };
    if (level === 'low') return { fill: '#16a34a', ring: '#22c55e', badge: '#166534' };
    return { fill: '#9ca3af', ring: '#d1d5db', badge: '#4b5563' };
  };

  const activeBuses = publicDrivers.filter((d) => d.gpsEnabled);

  return (
    <div
      className={`relative rounded-xl border border-gray-200 bg-[#f8f9fa] overflow-hidden select-none ${
        highlightTarget ? 'trace-highlight' : ''
      }`}
    >
      <svg
        viewBox="0 0 340 232"
        className={`block w-full ${compact ? 'h-[152px]' : 'h-[178px]'}`}
        role="img"
        aria-label={isAr ? 'خريطة قنا وجامعة جنوب الوادي التفاعلية' : 'Interactive Qena and SVNU Map'}
      >
        <title>{isAr ? 'خريطة قنا وجامعة جنوب الوادي الأهلية' : 'Qena & SVNU Campus Map'}</title>
        <defs>
          <linearGradient id="nileWater" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#7dd3fc" />
          </linearGradient>
          <radialGradient id="campusGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6ae47" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#d6ae47" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle city grid */}
        <rect width="340" height="232" fill="#f3f4f6" />
        <g stroke="#e5e7eb" strokeWidth="0.6">
          {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
            <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="232" />
          ))}
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={`hy-${y}`} x1="0" y1={y} x2="340" y2={y} />
          ))}
        </g>

        {/* Nile River curve on western edge of Qena */}
        <path
          d="M -10 20 C 32 70, 48 135, 24 242 L -10 242 Z"
          fill="url(#nileWater)"
          opacity="0.85"
        />
        <text
          x="18"
          y="132"
          fontSize="7.5"
          fontWeight="700"
          fill="#0369a1"
          transform="rotate(-78 18 132)"
          opacity="0.8"
        >
          {isAr ? 'نهر النيل' : 'Nile River'}
        </text>

        {/* University Campus Zone highlight around SVU & SVNU */}
        <ellipse cx="242" cy="96" rx="58" ry="42" fill="url(#campusGlow)" />
        <text x="208" y="48" fontSize="6.6" fontWeight="700" fill="#886717" textAnchor="middle">
          {isAr ? 'نطاق جامعتي جنوب الوادي' : 'SVU / SVNU Corridor'}
        </text>

        {/* Road Network */}
        <g stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round">
          {QENA_ROADS.map(([a, b]) => {
            const sa = getStopById(a);
            const sb = getStopById(b);
            return <line key={`${a}-${b}`} x1={sa.x} y1={sa.y} x2={sb.x} y2={sb.y} />;
          })}
        </g>
        <g stroke="#ffffff" strokeWidth="1.2" strokeDasharray="3 3" strokeLinecap="round" opacity="0.8">
          {QENA_ROADS.map(([a, b]) => {
            const sa = getStopById(a);
            const sb = getStopById(b);
            return <line key={`dash-${a}-${b}`} x1={sa.x} y1={sa.y} x2={sb.x} y2={sb.y} />;
          })}
        </g>

        {/* Passenger selected route */}
        {mode !== 'heatmap' && pickup && dest && pickup.id !== dest.id && (
          <g>
            <line
              x1={pickup.x}
              y1={pickup.y}
              x2={dest.x}
              y2={dest.y}
              stroke="#886717"
              strokeWidth="3.5"
              strokeDasharray="6 3"
              strokeLinecap="round"
            />
            {showDriverTracking && (
              <g>
                <circle
                  cx={(pickup.x + dest.x) / 2 - 12}
                  cy={(pickup.y + dest.y) / 2 + 4}
                  r="8"
                  fill="#1a1a1a"
                  stroke="#d6ae47"
                  strokeWidth="2"
                />
                <text
                  x={(pickup.x + dest.x) / 2 - 12}
                  y={(pickup.y + dest.y) / 2 + 7}
                  fontSize="8"
                  textAnchor="middle"
                  fill="#d6ae47"
                  fontWeight="700"
                >
                  🚗
                </text>
              </g>
            )}
          </g>
        )}

        {/* Public Driver Published & Preview Routes (PUB-FR-10, 11) */}
        {mode === 'heatmap' && publishedRoute && (
          <g>
            {(() => {
              const rFrom = getStopById(publishedRoute.from);
              const rTo = getStopById(publishedRoute.to);
              return (
                <line
                  x1={rFrom.x}
                  y1={rFrom.y}
                  x2={rTo.x}
                  y2={rTo.y}
                  stroke="#886717"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              );
            })()}
          </g>
        )}

        {mode === 'heatmap' && previewRoute && (
          <g>
            {(() => {
              const pFrom = getStopById(previewRoute.from);
              const pTo = getStopById(previewRoute.to);
              return (
                <line
                  x1={pFrom.x}
                  y1={pFrom.y}
                  x2={pTo.x}
                  y2={pTo.y}
                  stroke="#2563eb"
                  strokeWidth="3.5"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
              );
            })()}
          </g>
        )}

        {/* Heat Map Halos (PUB-FR-05, 06, 07, PUB-DR-03..06) */}
        {mode === 'heatmap' &&
          QENA_STOPS.map((stop) => {
            const info = demandByStop[stop.id];
            if (!info || info.seats <= 0) return null;
            const c = heatColor(info.level);
            const r = info.level === 'high' ? 28 : info.level === 'medium' ? 22 : 16;
            return (
              <g key={`heat-${stop.id}`}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={r}
                  fill={c.fill}
                  opacity="0.22"
                  className="animate-pulse"
                />
                <circle cx={stop.x} cy={stop.y} r={r * 0.62} fill={c.fill} opacity="0.34" />
                {info.needsVehicles && (
                  <g transform={`translate(${stop.x + 12}, ${stop.y - 22})`}>
                    <rect
                      x="-18"
                      y="-7"
                      width="36"
                      height="13"
                      rx="6"
                      fill="#991b1b"
                      stroke="#ffffff"
                      strokeWidth="1"
                    />
                    <text x="0" y="2.2" fontSize="6.5" fontWeight="700" fill="#ffffff" textAnchor="middle">
                      {isAr ? 'محتاج باص!' : 'NEED BUS'}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

        {/* Active Public Drivers on Map (PUB-FR-04, PUB-DR-07: only GPS-enabled shown) */}
        {mode === 'heatmap' &&
          activeBuses.map((drv, idx) => {
            const st = getStopById(drv.stopId);
            const dx = (idx % 2 === 0 ? -13 : 13);
            const dy = 11;
            return (
              <g key={drv.id} transform={`translate(${st.x + dx}, ${st.y + dy})`}>
                <rect x="-8" y="-6" width="16" height="12" rx="4" fill="#1a1a1a" stroke="#d6ae47" strokeWidth="1.2" />
                <text x="0" y="2.5" fontSize="7" textAnchor="middle" fill="#d6ae47" fontWeight="700">
                  🚐
                </text>
              </g>
            );
          })}

        {/* Current Driver GPS Marker (PUB-FR-02, 03) */}
        {mode === 'heatmap' && myPublicDriver.gpsEnabled && (
          (() => {
            const cur = getStopById(myPublicDriver.currentStopId);
            return (
              <g transform={`translate(${cur.x - 16}, ${cur.y - 11})`}>
                <circle cx="0" cy="0" r="8" fill="#886717" stroke="#ffffff" strokeWidth="2" />
                <text x="0" y="2.8" fontSize="6.2" textAnchor="middle" fill="#ffffff" fontWeight="700">
                  {isAr ? 'أنا' : 'YOU'}
                </text>
              </g>
            );
          })()
        )}

        {/* Stops Nodes */}
        {QENA_STOPS.map((stop) => {
          const isPickup = mode !== 'heatmap' && stop.id === pickupId;
          const isDest = mode !== 'heatmap' && stop.id === destinationId;
          const demand = demandByStop[stop.id];
          const hc = heatColor(demand?.level || 'none');

          return (
            <g
              key={stop.id}
              onClick={() => onSelectStop && onSelectStop(stop.id)}
              className={onSelectStop ? 'cursor-pointer' : ''}
            >
              {/* Outer ring for pickup/dest */}
              {(isPickup || isDest) && (
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="10.5"
                  fill={isPickup ? '#886717' : '#1a1a1a'}
                  opacity="0.22"
                />
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={mode === 'heatmap' && demand?.seats > 0 ? 7.5 : isPickup || isDest ? 6.5 : 5}
                fill={
                  mode === 'heatmap'
                    ? demand?.seats > 0
                      ? hc.fill
                      : '#6b7280'
                    : isPickup
                    ? '#886717'
                    : isDest
                    ? '#1a1a1a'
                    : stop.category === 'campus'
                    ? '#d6ae47'
                    : '#ffffff'
                }
                stroke={isDest ? '#d6ae47' : '#ffffff'}
                strokeWidth="2"
              />

              {/* Seat count inside heat node */}
              {mode === 'heatmap' && demand?.seats > 0 && (
                <text
                  x={stop.x}
                  y={stop.y + 2.6}
                  fontSize="7.2"
                  fontWeight="700"
                  fill="#ffffff"
                  textAnchor="middle"
                >
                  {demand.seats}
                </text>
              )}

              {/* Stop Label Pill */}
              <g transform={`translate(${stop.x}, ${stop.y + 15})`}>
                <rect
                  x="-28"
                  y="-6"
                  width="56"
                  height="11.5"
                  rx="3"
                  fill={
                    isPickup
                      ? '#886717'
                      : isDest
                      ? '#1a1a1a'
                      : 'rgba(255,255,255,0.92)'
                  }
                  stroke={isPickup || isDest ? '#d6ae47' : '#e5e7eb'}
                  strokeWidth="0.7"
                />
                <text
                  x="0"
                  y="2"
                  fontSize="6.2"
                  fontWeight="700"
                  fill={isPickup || isDest ? '#ffffff' : '#1f2937'}
                  textAnchor="middle"
                >
                  {isAr ? stop.shortAr : stop.shortEn}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-1 bg-white/95 border-t border-gray-200 px-2.5 py-1 text-[10px] text-gray-600">
        {mode === 'heatmap' ? (
          <>
            <span className="inline-flex items-center gap-1 font-semibold">
              <span className="h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />
              {isAr ? 'مرتفع (8+)' : 'High (8+)'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
              {isAr ? 'متوسط (4–7)' : 'Med (4–7)'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <span className="h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
              {isAr ? 'منخفض (1–3)' : 'Low (1–3)'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#886717]">
              🚐 {activeBuses.length + (myPublicDriver.gpsEnabled ? 1 : 0)}{' '}
              {isAr ? 'ميكروباص' : 'buses'}
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1 font-semibold text-[#886717]">
              <span className="h-2 w-2 rounded-full bg-[#886717]" aria-hidden="true" />
              {isAr ? 'انطلاق' : 'Pickup'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#1a1a1a]">
              <span className="h-2 w-2 rounded-full bg-[#1a1a1a] ring-1 ring-[#d6ae47]" aria-hidden="true" />
              {isAr ? 'وجهة' : 'Dest'}
            </span>
            <span className="text-gray-500">
              {isAr ? 'اضغط على أي محطة للتحديد' : 'Tap any Qena stop'}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

