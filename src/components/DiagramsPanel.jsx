import React, { useState } from 'react';
import { GitBranch, Database, Users } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function DiagramsPanel() {
  const { isAr, setFreePlay, setPhoneScreen, showToast } = useApp();
  const [tab, setTab] = useState('usecase'); // usecase | flow | er

  const jumpPhone = (screen, labelEn, labelAr) => {
    setFreePlay(true);
    setPhoneScreen(screen);
    showToast(
      `Previewing "${labelEn}" in the live phone MVP`,
      `عرض «${labelAr}» مباشرة في النموذج التفاعلي`,
      'gold'
    );
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Diagram Switch Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="System Diagrams">
        {[
          { id: 'usecase', icon: Users, en: 'Use Case Diagram', ar: 'مخطط حالات الاستخدام (Use Case)' },
          { id: 'flow', icon: GitBranch, en: 'Passenger & Driver Flowcharts', ar: 'مخطط تدفق الراكب والسائق (Flowchart)' },
          { id: 'er', icon: Database, en: 'Database ER Diagram', ar: 'مخطط قاعدة البيانات (ER Diagram)' },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition-all ${
                active
                  ? 'bg-[#886717] text-white border-[#886717] shadow-sm'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#886717] hover:text-[#886717]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? item.ar : item.en}</span>
            </button>
          );
        })}
      </div>

      {/* Diagram Canvas */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-3 overflow-hidden">
        {tab === 'usecase' && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-gray-500">
              {isAr
                ? 'اضغط على أي حالة استخدام لتشغيل شاشتها الحية في الهاتف ←'
                : 'Click any Use Case oval to preview its live screen inside the phone →'}
            </p>
            <svg
              viewBox="0 0 640 315"
              className="w-full h-auto max-h-[330px] block"
              role="img"
              aria-label="Al-Sekka Use Case Diagram"
            >
              <title>على السكة — Al-Sekka Use Case Diagram</title>
              {/* System Boundary */}
              <rect
                x="130"
                y="12"
                width="380"
                height="292"
                rx="16"
                fill="#fefce8"
                fillOpacity="0.45"
                stroke="#886717"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text x="320" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#886717">
                {isAr ? 'حدود نظام على السكة — Al-Sekka (مدمج مع بوابة SVNU)' : 'على السكة — Al-Sekka System Boundary (SVNU Integrated)'}
              </text>

              {/* Actors Left */}
              {/* Passenger */}
              <g transform="translate(55, 88)">
                <circle cx="0" cy="-22" r="10" fill="#fff" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="-11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <text x="0" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#111827">
                  {isAr ? 'الراكب (طالب SVNU)' : 'Passenger'}
                </text>
              </g>

              {/* SVNU Portal / Admin */}
              <g transform="translate(55, 224)">
                <circle cx="0" cy="-22" r="10" fill="#fefce8" stroke="#886717" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#886717" strokeWidth="2" />
                <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#886717" strokeWidth="2" />
                <line x1="0" y1="12" x2="-11" y2="28" stroke="#886717" strokeWidth="2" />
                <line x1="0" y1="12" x2="11" y2="28" stroke="#886717" strokeWidth="2" />
                <text x="0" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#886717">
                  {isAr ? 'المشرف / الإدارة' : 'System Admin'}
                </text>
              </g>

              {/* Actors Right */}
              {/* Public Driver */}
              <g transform="translate(585, 92)">
                <circle cx="0" cy="-22" r="10" fill="#fff" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="-11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <text x="0" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">
                  {isAr ? 'سائق ميكروباص' : 'Public Driver'}
                </text>
              </g>

              {/* Private Driver */}
              <g transform="translate(585, 224)">
                <circle cx="0" cy="-22" r="10" fill="#fff" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="-12" x2="0" y2="12" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="-11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <line x1="0" y1="12" x2="11" y2="28" stroke="#1a1a1a" strokeWidth="2" />
                <text x="0" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">
                  {isAr ? 'سائق ملاكي' : 'Private Driver'}
                </text>
              </g>

              {/* Connector Lines */}
              <g stroke="#9ca3af" strokeWidth="1.4">
                <line x1="72" y1="84" x2="178" y2="68" />
                <line x1="72" y1="92" x2="152" y2="124" />
                <line x1="72" y1="100" x2="152" y2="180" />
                <line x1="72" y1="224" x2="205" y2="266" />
                <line x1="566" y1="88" x2="462" y2="68" />
                <line x1="566" y1="96" x2="496" y2="124" />
                <line x1="566" y1="106" x2="496" y2="180" />
                <line x1="566" y1="220" x2="496" y2="228" />
                <line x1="566" y1="234" x2="424" y2="266" />
              </g>

              {/* Interactive Use Case Ovals */}
              {[
                {
                  cx: 320,
                  cy: 68,
                  rx: 142,
                  ry: 20,
                  en: 'Register / OTP / SVNU Portal SSO',
                  ar: 'التسجيل والتحقق بـ OTP / بوابة SVNU',
                  screen: 'auth',
                  fill: '#ffffff',
                },
                {
                  cx: 236,
                  cy: 124,
                  rx: 84,
                  ry: 20,
                  en: 'Private Fare & Offers',
                  ar: 'اقتراح السعر والتفاوض',
                  screen: 'pass-private',
                  fill: '#ffffff',
                },
                {
                  cx: 236,
                  cy: 180,
                  rx: 84,
                  ry: 20,
                  en: 'Need a Ride + "تمام"',
                  ar: 'طلب ميكروباص + «تمام»',
                  screen: 'pass-public',
                  fill: '#ffffff',
                },
                {
                  cx: 418,
                  cy: 124,
                  rx: 78,
                  ry: 20,
                  en: 'Demand Heat Map',
                  ar: 'الخريطة الحرارية للطلب',
                  screen: 'pub-driver',
                  fill: '#ffffff',
                },
                {
                  cx: 418,
                  cy: 180,
                  rx: 78,
                  ry: 20,
                  en: 'GPS & Route Sharing',
                  ar: 'مشاركة GPS والمسار',
                  screen: 'pub-driver',
                  fill: '#ffffff',
                },
                {
                  cx: 418,
                  cy: 228,
                  rx: 78,
                  ry: 19,
                  en: 'Accept / Start / Finish',
                  ar: 'قبول / بدء / إنهاء الملاكي',
                  screen: 'priv-driver',
                  fill: '#ffffff',
                },
                {
                  cx: 315,
                  cy: 268,
                  rx: 110,
                  ry: 20,
                  en: 'Verify & Approve Drivers (Admin)',
                  ar: 'مراجعة واعتماد السائقين (المشرف)',
                  screen: 'driver-verify',
                  fill: '#1a1a1a',
                  dark: true,
                },
              ].map((uc) => (
                <g
                  key={uc.en}
                  onClick={() => jumpPhone(uc.screen, uc.en, uc.ar)}
                  className="cursor-pointer group"
                >
                  <ellipse
                    cx={uc.cx}
                    cy={uc.cy}
                    rx={uc.rx}
                    ry={uc.ry}
                    fill={uc.fill}
                    stroke={uc.dark ? '#d6ae47' : '#886717'}
                    strokeWidth="1.8"
                  />
                  <text
                    x={uc.cx}
                    y={uc.cy + 3.5}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fill={uc.dark ? '#d6ae47' : '#1f2937'}
                  >
                    {isAr ? uc.ar : uc.en}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}

        {tab === 'flow' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Passenger Flow */}
            <div className="rounded-xl border border-[#886717]/30 bg-[#fefce8]/40 p-2">
              <p className="text-xs font-bold text-[#886717] mb-1">
                {isAr ? '1. مخطط تدفق الراكب (Passenger Flow)' : '1. Passenger Journey Flowchart'}
              </p>
              <svg viewBox="0 0 280 265" className="w-full max-h-[246px] h-auto block" role="img" aria-label="Passenger Flowchart">
                <title>Passenger Flowchart</title>
                <defs>
                  <marker id="arrGold" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#886717" />
                  </marker>
                </defs>
                {/* Start */}
                <rect x="75" y="6" width="130" height="26" rx="13" fill="#1a1a1a" />
                <text x="140" y="22.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#d6ae47">
                  {isAr ? 'دخول (OTP / بوابة SVNU)' : 'Login (OTP / SVNU SSO)'}
                </text>
                <line x1="140" y1="32" x2="140" y2="48" stroke="#886717" strokeWidth="1.6" markerEnd="url(#arrGold)" />

                {/* Map Pickup/Dest */}
                <rect x="52" y="50" width="176" height="28" rx="6" fill="#fff" stroke="#886717" strokeWidth="1.5" />
                <text x="140" y="67.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1f2937">
                  {isAr ? 'تحديد الانطلاق والوجهة (قنا)' : 'Select Pickup & Destination'}
                </text>
                <line x1="140" y1="78" x2="140" y2="94" stroke="#886717" strokeWidth="1.6" markerEnd="url(#arrGold)" />

                {/* Decision Diamond */}
                <polygon points="140,96 205,118 140,140 75,118" fill="#fefce8" stroke="#b8860b" strokeWidth="1.8" />
                <text x="140" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="#755811">
                  {isAr ? 'نوع الرحلة؟' : 'Ride Type?'}
                </text>

                {/* Branch Left: Private */}
                <path d="M 75 118 L 58 118 L 58 152" fill="none" stroke="#886717" strokeWidth="1.5" markerEnd="url(#arrGold)" />
                <rect
                  x="6"
                  y="154"
                  width="116"
                  height="38"
                  rx="7"
                  fill="#fff"
                  stroke="#886717"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onClick={() => jumpPhone('pass-private', 'Private Ride', 'رحلة خاصة')}
                />
                <text x="64" y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#886717">
                  {isAr ? 'ملاكي: اقتراح سعر' : 'Private: Propose Fare'}
                </text>
                <text x="64" y="183" textAnchor="middle" fontSize="8" fill="#4b5563">
                  {isAr ? 'عروض / تفاوض ← تأكيد' : 'Offers/Counter → Lock'}
                </text>

                {/* Branch Right: Public */}
                <path d="M 205 118 L 216 118 L 216 152" fill="none" stroke="#1a1a1a" strokeWidth="1.5" markerEnd="url(#arrGold)" />
                <rect
                  x="154"
                  y="154"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#fff"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onClick={() => jumpPhone('pass-public', 'Public Ride', 'رحلة ميكروباص')}
                />
                <text x="214" y="170" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#111827">
                  {isAr ? 'ميكروباص: مقاعد +' : 'Public: Seats +'}
                </text>
                <text x="214" y="183" textAnchor="middle" fontSize="8" fill="#4b5563">
                  Need a Ride → HeatMap
                </text>

                {/* Merge to Waiting & Complete */}
                <line x1="64" y1="192" x2="64" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="214" y1="192" x2="214" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="64" y1="216" x2="214" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="140" y1="216" x2="140" y2="229" stroke="#886717" strokeWidth="1.5" markerEnd="url(#arrGold)" />

                <rect x="26" y="231" width="228" height="28" rx="14" fill="#166534" />
                <text x="140" y="248.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
                  {isAr ? 'تتبع / اتصال ← تأكيد الركوب «تمام» وتحديث الطلب' : 'Track / Call → Confirm "تمام" & Update Demand'}
                </text>
              </svg>
            </div>

            {/* Driver Flow */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-2">
              <p className="text-xs font-bold text-gray-900 mb-1">
                {isAr ? '2. مخطط تدفق السائق (Driver Flow)' : '2. Driver Verification & Dispatch Flow'}
              </p>
              <svg viewBox="0 0 280 265" className="w-full max-h-[246px] h-auto block" role="img" aria-label="Driver Flowchart">
                <title>Driver Flowchart</title>
                <rect x="52" y="6" width="176" height="26" rx="13" fill="#1a1a1a" />
                <text x="140" y="22.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#d6ae47">
                  {isAr ? 'تسجيل السائق + رخصة ومركبة' : 'Register + License & Vehicle Docs'}
                </text>
                <line x1="140" y1="32" x2="140" y2="48" stroke="#886717" strokeWidth="1.6" markerEnd="url(#arrGold)" />

                {/* Admin Approval Gate */}
                <polygon
                  points="140,50 218,74 140,98 62,74"
                  fill="#fff"
                  stroke="#886717"
                  strokeWidth="1.8"
                  className="cursor-pointer"
                  onClick={() => jumpPhone('driver-verify', 'Admin Gate', 'بوابة الاعتماد')}
                />
                <text x="140" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fill="#886717">
                  {isAr ? 'معتمد من الإدارة؟' : 'Admin Approved?'}
                </text>

                {/* NO -> Blocked */}
                <line x1="62" y1="74" x2="16" y2="74" stroke="#dc2626" strokeWidth="1.5" />
                <rect x="4" y="86" width="56" height="26" rx="5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.2" />
                <text x="32" y="102" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991b1b">
                  {isAr ? 'محظور' : 'Blocked'}
                </text>
                <line x1="16" y1="74" x2="16" y2="85" stroke="#dc2626" strokeWidth="1.5" />

                {/* YES -> Split Public / Private */}
                <line x1="140" y1="98" x2="140" y2="124" stroke="#16a34a" strokeWidth="1.6" />
                <line x1="68" y1="124" x2="212" y2="124" stroke="#886717" strokeWidth="1.5" />
                <line x1="68" y1="124" x2="68" y2="140" stroke="#886717" strokeWidth="1.5" markerEnd="url(#arrGold)" />
                <line x1="212" y1="124" x2="212" y2="140" stroke="#886717" strokeWidth="1.5" markerEnd="url(#arrGold)" />

                <rect
                  x="8"
                  y="142"
                  width="122"
                  height="52"
                  rx="7"
                  fill="#fff"
                  stroke="#886717"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onClick={() => jumpPhone('pub-driver', 'Public Driver', 'سائق الميكروباص')}
                />
                <text x="69" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#886717">
                  {isAr ? 'ميكروباص (Public)' : 'Public Microbus'}
                </text>
                <text x="69" y="172" textAnchor="middle" fontSize="7.8" fill="#4b5563">
                  {isAr ? 'خريطة حرارية + GPS' : 'Live Heat Map + GPS'}
                </text>
                <text x="69" y="185" textAnchor="middle" fontSize="7.8" fill="#4b5563">
                  {isAr ? 'معاينة ونشر المسار' : 'Preview & Share Route'}
                </text>

                <rect
                  x="150"
                  y="142"
                  width="124"
                  height="52"
                  rx="7"
                  fill="#fff"
                  stroke="#1a1a1a"
                  strokeWidth="1.5"
                  className="cursor-pointer"
                  onClick={() => jumpPhone('priv-driver', 'Private Driver', 'سائق ملاكي')}
                />
                <text x="212" y="158" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#111827">
                  {isAr ? 'ملاكي (Private)' : 'Private Driver'}
                </text>
                <text x="212" y="172" textAnchor="middle" fontSize="7.8" fill="#4b5563">
                  {isAr ? 'قبول / رفض / عرض مقابل' : 'Accept / Decline / Counter'}
                </text>
                <text x="212" y="185" textAnchor="middle" fontSize="7.8" fill="#4b5563">
                  {isAr ? 'قفل التعيين الحصري' : 'Single-Driver Lock'}
                </text>

                <line x1="69" y1="194" x2="69" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="212" y1="194" x2="212" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="69" y1="216" x2="212" y2="216" stroke="#886717" strokeWidth="1.5" />
                <line x1="140" y1="216" x2="140" y2="229" stroke="#886717" strokeWidth="1.5" markerEnd="url(#arrGold)" />

                <rect x="24" y="231" width="232" height="28" rx="14" fill="#886717" />
                <text x="140" y="248.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#ffffff">
                  {isAr ? 'بدء الرحلة ← إتمام الرحلة + حفظ السجلات' : 'Start Ride → Complete Trip + Audit Records'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {tab === 'er' && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-gray-500">
              {isAr
                ? 'نموذج الكيانات والعلاقات (ER Diagram) المطابق لمتطلبات SRS ودمج بوابة SVNU:'
                : 'Normalized Entity-Relationship Schema aligned with SRS modules & SVNU Portal integration:'}
            </p>
            <svg viewBox="0 0 640 318" className="w-full h-auto max-h-[322px] block" role="img" aria-label="Database ER Diagram" dir="ltr">
              <title>Al-Sekka ER Diagram</title>
              {/* Relationships Lines (academically accurate links) */}
              <g stroke="#886717" strokeWidth="1.8" fill="none">
                {/* USERS 1:0..1 DRIVER_PROFILES */}
                <line x1="185" y1="72" x2="235" y2="72" />
                {/* DRIVER_PROFILES 1:N PUBLIC_ROUTES */}
                <line x1="415" y1="72" x2="455" y2="72" />
                {/* USERS 1:N PRIVATE_RIDES */}
                <line x1="95" y1="138" x2="95" y2="180" />
                {/* DRIVER_PROFILES 1:N COUNTEROFFERS */}
                <line x1="325" y1="138" x2="325" y2="180" />
                {/* PRIVATE_RIDES 1:N COUNTEROFFERS */}
                <line x1="190" y1="238" x2="235" y2="238" />
                {/* USERS 1:N PUBLIC_REQUESTS (routed cleanly via middle corridor) */}
                <path d="M 185 118 L 210 118 L 210 158 L 505 158 L 505 180" />
                {/* PUBLIC_ROUTES N:M Demand Zones (PUBLIC_REQUESTS) */}
                <line x1="568" y1="138" x2="568" y2="180" strokeDasharray="4 3" />
              </g>
              {/* Cardinality badges */}
              <g fontSize="8.8" fontWeight="700" fill="#755811">
                <text x="210" y="66" textAnchor="middle">1 : 0..1</text>
                <text x="435" y="66" textAnchor="middle">1 : N</text>
                <text x="108" y="164">1 : N</text>
                <text x="336" y="164">1 : N</text>
                <text x="212" y="232" textAnchor="middle">1 : N</text>
                <text x="462" y="153">USERS 1 : N</text>
                <text x="580" y="164">zone</text>
              </g>

              {/* Entity Cards */}
              {[
                {
                  x: 10,
                  y: 12,
                  w: 175,
                  h: 126,
                  title: 'USERS',
                  fields: ['PK user_id', 'role (PASS|DRV|ADMIN)', 'mobile_phone (UNIQUE)', 'password_hash (salted)', 'svnu_portal_id (opt)', 'otp_verified_at'],
                },
                {
                  x: 235,
                  y: 12,
                  w: 180,
                  h: 126,
                  title: 'DRIVER_PROFILES',
                  fields: ['PK/FK driver_id → USERS', 'age (≥18) • license_no', 'vehicle_type (PUB|PRIV)', 'plate_no • max_capacity', 'approval_status (Admin)', 'gps_enabled • lat/lng'],
                },
                {
                  x: 455,
                  y: 12,
                  w: 175,
                  h: 126,
                  title: 'PUBLIC_ROUTES',
                  fields: ['PK route_id', 'FK driver_id → DRIVERS', 'FK start_stop_id', 'FK dest_stop_id', 'is_published (BOOL)', 'updated_at'],
                },
                {
                  x: 10,
                  y: 180,
                  w: 180,
                  h: 126,
                  title: 'PRIVATE_RIDES',
                  fields: ['PK ride_id', 'FK passenger_id', 'FK driver_id (UNIQUE lock)', 'pickup_stop • dest_stop', 'proposed_fare • agreed_fare', 'status (OPEN..DONE)'],
                },
                {
                  x: 235,
                  y: 180,
                  w: 185,
                  h: 126,
                  title: 'COUNTEROFFERS',
                  fields: ['PK offer_id', 'FK ride_id → PRIVATE_RIDES', 'FK driver_id → DRIVERS', 'offered_fare (EGP)', 'is_counter (BOOL)', 'status (PEND|ACC|REJ)'],
                },
                {
                  x: 455,
                  y: 180,
                  w: 175,
                  h: 126,
                  title: 'PUBLIC_REQUESTS',
                  fields: ['PK pub_req_id', 'FK passenger_id → USERS', 'FK pickup_stop_id (Zone)', 'FK dest_stop_id', 'seat_count (INT ≥ 1)', 'status (ACT|DONE|EXP)'],
                },
              ].map((e) => (
                <g key={e.title} transform={`translate(${e.x}, ${e.y})`}>
                  <rect width={e.w} height={e.h} rx="8" fill="#ffffff" stroke="#1f2937" strokeWidth="1.5" />
                  <rect width={e.w} height="24" rx="8" fill="#1a1a1a" />
                  <rect y="16" width={e.w} height="8" fill="#1a1a1a" />
                  <text x={e.w / 2} y="15.5" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#d6ae47">
                    {e.title}
                  </text>
                  {e.fields.map((f, idx) => (
                    <text
                      key={f}
                      x="8"
                      y={39 + idx * 14.5}
                      fontSize="8.4"
                      fontFamily="monospace"
                      fontWeight={idx === 0 ? '700' : '500'}
                      fill={idx === 0 ? '#886717' : '#374151'}
                    >
                      {f}
                    </text>
                  ))}
                </g>
              ))}
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

