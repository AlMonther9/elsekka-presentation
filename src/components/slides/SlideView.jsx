import React from 'react';
import {
  Sparkles,
  AlertCircle,
  Car,
  Bus,
  Layers,
  ShieldCheck,
  UserCheck,
  MapPin,
  Flame,
  Gauge,
  Rocket,
  CheckCircle2,
  Clock,
  Lock,
  Radio,
  Users,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { TEAM_MEMBERS } from '../../data/i18n.js';
import { REQ_STATS, FUTURE_REQUIREMENTS } from '../../data/requirements.js';
import SvnuCrest from '../SvnuCrest.jsx';
import ReqBadge from '../ReqBadge.jsx';
import DiagramsPanel from '../DiagramsPanel.jsx';
import ModuleReqExplorer from './ModuleReqExplorer.jsx';

function SlideHeader({ icon: Icon, badgeEn, badgeAr, titleEn, titleAr, subtitleEn, subtitleAr }) {
  const { isAr } = useApp();
  return (
    <div className="space-y-1.5">
      <div className="inline-flex items-center gap-2">
        <span className="h-9 w-9 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-bold uppercase tracking-wide text-[#886717] bg-[#886717]/10 px-2.5 py-0.5 rounded-full">
          {isAr ? badgeAr : badgeEn}
        </span>
      </div>
      <h1 className="text-2xl xl:text-[28px] font-bold text-gray-900 leading-tight">
        {isAr ? titleAr : titleEn}
      </h1>
      {(subtitleEn || subtitleAr) && (
        <p className="text-sm text-gray-600 leading-relaxed">
          {isAr ? subtitleAr : subtitleEn}
        </p>
      )}
    </div>
  );
}

export default function SlideView() {
  const { isAr, slideIndex, setFreePlay, setPhoneScreen } = useApp();

  // ================= SLIDE 1: COVER, TEAM & SVNU PORTAL FIT =================
  if (slideIndex === 0) {
    return (
      <div className="space-y-4 animate-slide-in">
        {/* Authentic SVNU Hero Card */}
        <div className="svnu-hero-bg svnu-hero-dots rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="inline-flex items-center gap-2 svnu-badge-pill rounded-full px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#d6ae47] animate-pulse" aria-hidden="true" />
              <span>
                {isAr
                  ? 'مناقشة مشروع مادة هندسة البرمجيات • حاسبات وذكاء اصطناعي'
                  : 'Software Engineering Project Defense • CS & AI'}
              </span>
            </div>
            <div className="h-14 w-14 rounded-xl bg-white p-1 shadow-lg ring-4 ring-[#b8860b]/35 shrink-0">
              <SvnuCrest size={48} />
            </div>
          </div>

          <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight">
            على السكة <span className="text-[#d6ae47]">— Al-Sekka</span>
          </h1>
          <p className="text-sm xl:text-base text-gray-200 mt-2 leading-relaxed max-w-2xl">
            {isAr
              ? 'نظام نقل طلابي ذكي لجامعة جنوب الوادي الأهلية بقنا (SVNU) يجمع بين التفاوض للملاكي والخريطة الحرارية للميكروباص — مصمم للدمج المباشر داخل البوابة الإلكترونية للجامعة.'
              : 'Smart campus transportation system for South Valley National University (SVNU – Qena) unifying Private fare negotiation and Public microbus Demand Heat Maps — engineered to merge natively into portal-svnu.qena-univ.net.'}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 font-semibold">
              {isAr ? '100 متطلب MVP موثّق' : '100 Formal MVP Requirements'}
            </span>
            <span className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 font-semibold">
              {isAr ? '12 شاشة نموذج تفاعلي' : '12-Screen Interactive MVP'}
            </span>
            <span className="px-3 py-1 rounded-lg bg-[#d6ae47] text-[#1f2933] font-bold">
              {isAr ? 'متوافق مع بوابة SVNU' : 'SVNU Portal-Ready PWA'}
            </span>
          </div>
        </div>

        {/* Team Members Grid (all 8 exact names from Requirements_2.pdf) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center">
                <Users className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-gray-900">
                  {isAr ? 'فريق العمل (8 أعضاء)' : 'Project Team (8 Members)'}
                </h2>
                <p className="text-[11px] text-gray-500">
                  {isAr ? 'جامعة جنوب الوادي الأهلية — قنا' : 'South Valley National University — Qena'}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#886717] bg-[#886717]/10 px-2.5 py-1 rounded-full">
              {isAr ? 'جرّب تطبيق البوابة في الهاتف ←' : 'Try the SVNU Portal app in the phone →'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TEAM_MEMBERS.map((m, idx) => (
              <div
                key={m.en}
                className="svnu-warm-card rounded-xl border border-gray-200/80 px-2.5 py-2 flex items-center gap-2"
              >
                <span className="h-6 w-6 rounded-full bg-[#886717] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-gray-900 truncate">
                    {isAr ? m.ar : m.en}
                  </p>
                  <p className="text-[9px] text-gray-500 truncate">
                    {isAr ? m.en : m.ar}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ================= SLIDE 2: PROBLEM & DUAL-MODE SOLUTION =================
  if (slideIndex === 1) {
    return (
      <div className="space-y-4 animate-slide-in">
        <SlideHeader
          icon={AlertCircle}
          badgeEn="Problem & Solution"
          badgeAr="المشكلة والحل المقترح"
          titleEn="Solving Daily Student Mobility in Qena & SVNU"
          titleAr="حل أزمة المواصلات اليومية لطلاب قنا وجامعة جنوب الوادي الأهلية"
          subtitleEn="Replacing blind waiting and uncoordinated microbuses with real-time demand intelligence."
          subtitleAr="الانتقال من الانتظار العشوائي وتكدس الميكروباصات إلى توزيع ذكي لحظي مبني على الطلب الفعلي."
        />

        {/* Problem Statement Cards (from elsekka.docx §2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            {
              titleEn: 'Long, Unpredictable Wait Times',
              titleAr: 'فترات انتظار طويلة وغير مضمونة',
              descEn: 'Students at Qena Station, El-Saa Square, and SVNU gates wait extensively—sometimes with zero microbuses arriving.',
              descAr: 'يقف الطلاب وقتاً طويلاً للوصول للجامعة وأحياناً لا تمر ميكروباصات لفترات طويلة.',
            },
            {
              titleEn: 'Demand Blindness & Clustering',
              titleAr: 'غياب التنسيق وتكدس الميكروباصات',
              descEn: 'Drivers lack demand visibility, causing empty vehicles to crowd one stop while high-demand campus stops starve.',
              descAr: 'لا يعرف السائقون أماكن التكدس فتتجه عدة ميكروباصات لنفس المنطقة وتُهمل مناطق أخرى.',
            },
          ].map((p) => (
            <div key={p.titleEn} className="bg-white rounded-xl border border-red-200/80 p-3.5 shadow-sm">
              <p className="text-xs font-bold text-red-800 mb-1">
                {isAr ? p.titleAr : p.titleEn}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isAr ? p.descAr : p.descEn}
              </p>
            </div>
          ))}
        </div>

        {/* Dual-Mode Solution Cards (from elsekka.docx §3) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="svnu-warm-card rounded-2xl border-2 border-[#886717]/40 p-4 shadow-sm space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-[#886717] text-white flex items-center justify-center">
                <Car className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-gray-900">
                  {isAr ? '1. الرحلة الخاصة — Private Ride' : '1. Private Ride (inDrive-Style)'}
                </h2>
                <p className="text-[11px] font-semibold text-[#886717]">
                  {isAr ? 'للطالب بمفرده أو مع أصدقائه' : 'Solo or student group rides'}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-700 leading-relaxed">
              {isAr
                ? 'يقترح الراكب السعر المناسب له، ويستقبل عروضاً أو عروضاً مقابلة من سائقين معتمدين، مع تثبيت الأجرة وتفعيل الاتصال بعد التأكيد فقط.'
                : 'Passengers propose their fare, review offers & counteroffers from verified drivers, lock mutual fare, and unlock phone contact strictly post-confirmation.'}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              <ReqBadge id="PASS-FR-04" compact />
              <ReqBadge id="PASS-FR-06" compact />
              <ReqBadge id="PRIV-DR-04" compact />
            </div>
          </div>

          <div className="svnu-dark-card rounded-2xl p-4 text-white shadow-md space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-[#d6ae47] text-[#1f2933] flex items-center justify-center">
                <Bus className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-white">
                  {isAr ? '2. الميكروباص — Public Ride' : '2. Public Microbus Coordination'}
                </h2>
                <p className="text-[11px] font-semibold text-[#d6ae47]">
                  {isAr ? 'Need a Ride + خريطة حرارية + «تمام»' : 'Need a Ride + Heat Map + "تمام"'}
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-200 leading-relaxed">
              {isAr
                ? 'يضغط الطالب Need a Ride محدداً عدد المقاعد فتضيء الخريطة الحرارية للسائقين، ويشارك السائقون مساراتهم، ثم يُحدّث زر «تمام» الطلب لحظياً.'
                : 'Students tap Need a Ride with seat count → lights up the driver Heat Map by headcount → drivers share routes → tapping "تمام" updates demand live.'}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              <ReqBadge id="PASS-FR-07" compact onDark />
              <ReqBadge id="PUB-FR-07" compact onDark />
              <ReqBadge id="PUB-FR-11" compact onDark />
            </div>
          </div>
        </div>

        {/* Portal Merge Callout */}
        <div className="bg-white rounded-xl border border-gray-200 px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-[#886717] shrink-0" aria-hidden="true" />
            <p className="text-xs text-gray-700">
              <strong className="text-gray-900">
                {isAr ? 'جاهزية الدمج مع بوابة SVNU: ' : 'SVNU Portal Merge Advantage: '}
              </strong>
              {isAr
                ? 'تستخدم بوابة الجامعة فعلياً تصميم PWA بهوية ذهبي/فحمي — مما يسمح بضم «على السكة» كخدمة أصلية داخل /dashboard.'
                : 'portal-svnu.qena-univ.net is already a Tailwind portrait PWA — allowing على السكة to plug straight into /dashboard.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ================= SLIDE 3: SRS OVERVIEW & 12-SCREEN MVP =================
  if (slideIndex === 2) {
    return (
      <div className="space-y-4 animate-slide-in">
        <SlideHeader
          icon={Layers}
          badgeEn="Software Requirements Specification"
          badgeAr="ملخص وثيقة المتطلبات ونطاق الـ MVP"
          titleEn="100 Formal MVP Requirements Across 4 Core Modules"
          titleAr="100 متطلب رسمي للـ MVP موزعة على 4 وحدات أساسية"
          subtitleEn="Structured into Functional (FR), Non-Functional (NFR), and Domain Requirements (DR) with strict MVP scoping."
          subtitleAr="مصنفة بدقة إلى متطلبات وظيفية (FR) وغير وظيفية (NFR) ومجالية (DR) مع تقليص التطبيق من 18 إلى 12 شاشة للـ MVP."
        />

        {/* Top KPI Counters */}
        <div className="grid grid-cols-4 gap-2.5">
          {[
            { val: REQ_STATS.totalMvp, en: 'MVP Total', ar: 'إجمالي MVP', style: 'svnu-hero-subtle text-white' },
            { val: REQ_STATS.fr, en: 'Functional (FR)', ar: 'وظيفية (FR)', style: 'bg-white border-2 border-[#886717] text-[#886717]' },
            { val: REQ_STATS.nfr, en: 'Non-Functional', ar: 'غير وظيفية (NFR)', style: 'bg-white border border-gray-300 text-gray-900' },
            { val: REQ_STATS.dr, en: 'Domain (DR)', ar: 'مجالية (DR)', style: 'svnu-warm-card border border-[#b8860b]/50 text-[#755811]' },
          ].map((k) => (
            <div key={k.en} className={`rounded-xl p-3 text-center shadow-sm ${k.style}`}>
              <p className="text-2xl font-extrabold leading-none">{k.val}</p>
              <p className="text-[11px] font-bold mt-1 opacity-90">{isAr ? k.ar : k.en}</p>
            </div>
          ))}
        </div>

        {/* 4 Modules Matrix Table (semantic HTML table per Accessibility guide) */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-xs">
            <caption className="visually-hidden">Requirements breakdown across the four system modules</caption>
            <thead className="bg-[#1a1a1a] text-[#d6ae47]">
              <tr>
                <th scope="col" className="px-3 py-2 text-start font-bold">
                  {isAr ? 'الوحدة (Module)' : 'Module'}
                </th>
                <th scope="col" className="px-2 py-2 text-center font-bold">FR</th>
                <th scope="col" className="px-2 py-2 text-center font-bold">NFR</th>
                <th scope="col" className="px-2 py-2 text-center font-bold">DR</th>
                <th scope="col" className="px-2 py-2 text-center font-bold">
                  {isAr ? 'الإجمالي' : 'Total'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { key: 'AUTH', en: '1. Authentication & Profiles (AUTH)', ar: '1. المصادقة والملفات الشخصية (AUTH)' },
                { key: 'PASS', en: '2. Passenger Services (PASS)', ar: '2. خدمات الراكب (PASS)' },
                { key: 'PUB', en: '3. Public Microbus Driver (PUB)', ar: '3. سائق الميكروباص (PUB)' },
                { key: 'PRIV', en: '4. Private Ride Driver (PRIV)', ar: '4. سائق الملاكي (PRIV)' },
              ].map((row) => {
                const m = REQ_STATS.byModule[row.key];
                return (
                  <tr key={row.key} className="hover:bg-[#fefce8]/60">
                    <th scope="row" className="px-3 py-2 text-start font-bold text-gray-900">
                      {isAr ? row.ar : row.en}
                    </th>
                    <td className="px-2 py-2 text-center font-bold text-[#886717]">{m.fr}</td>
                    <td className="px-2 py-2 text-center font-semibold text-gray-700">{m.nfr}</td>
                    <td className="px-2 py-2 text-center font-semibold text-amber-800">{m.dr}</td>
                    <td className="px-2 py-2 text-center font-extrabold text-gray-900">
                      {m.fr + m.nfr + m.dr}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 18 -> 12 Screens Trimming Strategy (from elsekka.docx §10) */}
        <div className="svnu-warm-card rounded-xl border border-[#b8860b]/40 p-3 text-xs text-gray-700 space-y-1">
          <p className="font-bold text-[#886717]">
            {isAr ? 'منهجية تقليص الـ MVP (18 شاشة ← 12 شاشة):' : 'MVP Scoping Discipline (18 Full Screens → 12 Core MVP Screens):'}
          </p>
          <p>
            {isAr
              ? '• استبعاد Onboarding، وسجل الرحلات والتقييمات (PASS-FR-15/16, PRIV-FR-08/09)، واشتراك السائق للمرحلة الثانية. • دمج اختيار المسار داخل خريطة الميكروباص، ودمج تفاصيل العرض داخل قائمة طلبات الملاكي.'
              : '• Deferred to Phase 2: Onboarding, Ride History & Ratings (PASS-FR-15/16, PRIV-FR-08/09), and Driver Subscription. • Merged Route Selection into Microbus Home & Offer Sheet into Private Requests.'}
          </p>
        </div>
      </div>
    );
  }

  // ================= SLIDE 4: SYSTEM MODELING DIAGRAMS =================
  if (slideIndex === 3) {
    return (
      <div className="space-y-3 animate-slide-in">
        <SlideHeader
          icon={Sparkles}
          badgeEn="Software Engineering Deliverables"
          badgeAr="مخرجات التحليل والتصميم (Section 11)"
          titleEn="Use Case, Flowcharts & Database ER Modeling"
          titleAr="مخططات حالات الاستخدام وتدفق العمليات وقاعدة البيانات"
          subtitleEn="Switch between all 3 academic deliverables below and click nodes to launch their matching screens in the phone."
          subtitleAr="تنقل بين المخططات الثلاثة المطلوبة للمناقشة واضغط على أي عنصر لتشغيل شاشته الحية في الهاتف."
        />
        <DiagramsPanel />
      </div>
    );
  }

  // ================= SLIDE 5: MODULE 1 — AUTH, OTP & PROFILES =================
  if (slideIndex === 4) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={ShieldCheck}
          badgeEn="Module 1A • AUTH"
          badgeAr="الوحدة 1 (أ) • AUTH"
          titleEn="Authentication, OTP Verification & Profiles"
          titleAr="المصادقة، التحقق عبر OTP، وإدارة الملفات الشخصية"
          subtitleEn="Mobile + OTP registration with role selection, secure password storage, recovery, and SVNU Portal SSO bridge."
          subtitleAr="تسجيل برقم الهاتف ورمز OTP مع اختيار الدور، تخزين آمن لكلمات المرور، واستعادة الحساب مع دعم الدخول عبر بوابة SVNU."
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'AUTH-FR-01',
              en: 'Passenger or Driver Role Registration + SVNU SSO',
              ar: 'تسجيل راكب أو سائق + دعم دخول بوابة SVNU',
            },
            {
              req: 'AUTH-NFR-03',
              en: 'OTP Expiry (60s) & Max 3 Attempts Lockout',
              ar: 'صلاحية OTP (60 ثانية) وقفل بعد 3 محاولات خاطئة',
            },
            {
              req: 'AUTH-NFR-01',
              en: 'Hashed & Salted Passwords over HTTPS',
              ar: 'تشفير كلمات المرور (Hash+Salt) ونقل عبر HTTPS',
            },
          ].map((c) => (
            <div key={c.req} className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-700 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer
          module="AUTH"
          ids={[
            'AUTH-FR-01',
            'AUTH-FR-02',
            'AUTH-FR-03',
            'AUTH-FR-04',
            'AUTH-FR-05',
            'AUTH-FR-07',
            'AUTH-FR-11',
            'AUTH-NFR-01',
            'AUTH-NFR-02',
            'AUTH-NFR-03',
            'AUTH-NFR-05',
          ]}
        />
      </div>
    );
  }

  // ================= SLIDE 6: MODULE 1B — DRIVER VERIFICATION & ADMIN GATE =================
  if (slideIndex === 5) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={UserCheck}
          badgeEn="Module 1B • AUTH Governance"
          badgeAr="الوحدة 1 (ب) • حوكمة وتوثيق السائقين"
          titleEn="Driver Eligibility, RBAC & Admin Approval Gate"
          titleAr="أهلية السائقين، الصلاحيات (RBAC)، وبوابة اعتماد الإدارة"
          subtitleEn="Unapproved or suspended drivers are strictly blocked from operating until Admins verify identity, license, and vehicle."
          subtitleAr="يُحظر عمل أي سائق غير معتمد أو موقوف تلقائياً حتى تراجع الإدارة هويته ورخصته وبيانات المركبة."
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'AUTH-DR-01',
              en: 'Minimum Age ≥ 18 & Valid Vehicle-Matched License',
              ar: 'السن ≥ 18 عاماً ورخصة قيادة سارية مطابقة للمركبة',
            },
            {
              req: 'AUTH-FR-08',
              en: 'Any License/Vehicle Edit Re-Triggers Admin Review',
              ar: 'أي تعديل في الرخصة أو المركبة يُحال لمراجعة المشرف',
            },
            {
              req: 'AUTH-FR-12',
              en: 'Live RBAC Gate Blocks Unapproved / Suspended Drivers',
              ar: 'منع فوري لخدمات السائق إذا كان الحساب معلقاً أو موقوفاً',
            },
          ].map((c) => (
            <div key={c.req} className="svnu-warm-card rounded-xl border border-[#b8860b]/40 p-2.5 space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-800 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer
          module="AUTH"
          ids={[
            'AUTH-FR-06',
            'AUTH-FR-08',
            'AUTH-FR-09',
            'AUTH-FR-10',
            'AUTH-FR-12',
            'AUTH-NFR-04',
            'AUTH-DR-01',
            'AUTH-DR-02',
            'AUTH-DR-03',
          ]}
        />
      </div>
    );
  }

  // ================= SLIDE 7: MODULE 2A — PASSENGER PRIVATE RIDE =================
  if (slideIndex === 6) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={Car}
          badgeEn="Module 2A • PASS (Private)"
          badgeAr="الوحدة 2 (أ) • الراكب — الرحلة الخاصة"
          titleEn="Passenger Private Ride & Fare Negotiation"
          titleAr="الرحلة الخاصة (ملاكي) والتفاوض على السعر"
          subtitleEn="Tap stops on the Qena/SVNU map, propose your fare, compare driver counteroffers, lock 1 driver, and unlock calling."
          subtitleAr="حدد موقعك على خريطة قنا، اقترح الأجرة، قارن عروض السائقين والمفاوضات، وثبّت سائقاً واحداً لتفعيل الاتصال والتتبع."
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'PASS-DR-04',
              en: 'Mutual Fare Agreement Locked Before Confirmation',
              ar: 'تثبيت الأجرة المتفق عليها قبل تأكيد الرحلة',
            },
            {
              req: 'PASS-DR-06',
              en: 'Single Driver Exclusively Assigned Per Request',
              ar: 'تعيين سائق واحد فقط لكل طلب رحلة',
            },
            {
              req: 'PASS-NFR-02',
              en: 'Phone Number Hidden Until Confirmed (Privacy Gate)',
              ar: 'إخفاء رقم الهاتف ومشاركته فقط بعد التأكيد',
            },
          ].map((c) => (
            <div key={c.req} className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-700 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer
          module="PASS"
          ids={[
            'PASS-FR-01',
            'PASS-FR-02',
            'PASS-FR-03',
            'PASS-FR-04',
            'PASS-FR-05',
            'PASS-FR-06',
            'PASS-FR-10',
            'PASS-FR-11',
            'PASS-FR-12',
            'PASS-NFR-02',
            'PASS-DR-01',
            'PASS-DR-02',
            'PASS-DR-04',
            'PASS-DR-05',
            'PASS-DR-06',
            'PASS-DR-07',
          ]}
        />
      </div>
    );
  }

  // ================= SLIDE 8: MODULE 2B — PASSENGER PUBLIC RIDE =================
  if (slideIndex === 7) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={Bus}
          badgeEn="Module 2B • PASS (Public)"
          badgeAr="الوحدة 2 (ب) • الراكب — الميكروباص"
          titleEn='Public Ride: "Need a Ride", Seats & "تمام" Confirmation'
          titleAr='الرحلة العامة (ميكروباص): زر Need a Ride وتأكيد الركوب «تمام»'
          subtitleEn='Try requesting 4+ seats at El-Saa Square in the phone right now, then advance to Slide 9 to watch the Heat Map turn Red live!'
          subtitleAr='جرّب الآن طلب 4 مقاعد في ميدان الساعة داخل الهاتف، ثم انتقل للشريحة 9 وشاهد الخريطة الحرارية تتحول للأحمر لحظياً!'
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'PASS-FR-07',
              en: 'One-Tap "Need a Ride" Broadcasts Student Demand',
              ar: 'زر Need a Ride يبث وجود الطالب فوراً لسائقي الميكروباص',
            },
            {
              req: 'PASS-FR-08',
              en: 'Exact Seat Count Drives Accurate Headcount Heat Map',
              ar: 'تحديد عدد المقاعد يُحسب بدقة في كثافة الخريطة الحرارية',
            },
            {
              req: 'PASS-FR-13',
              en: 'Waiting Screen + "تمام" Boarding / Cancel Updates Live',
              ar: 'شاشة انتظار + زر «تمام» أو الإلغاء لتحديث الطلب لحظياً',
            },
          ].map((c) => (
            <div key={c.req} className="svnu-warm-card rounded-xl border border-[#b8860b]/40 p-2.5 space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-800 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer
          module="PASS"
          ids={[
            'PASS-FR-07',
            'PASS-FR-08',
            'PASS-FR-09',
            'PASS-FR-13',
            'PASS-FR-14',
            'PASS-DR-03',
          ]}
        />
      </div>
    );
  }

  // ================= SLIDE 9: MODULE 3 — PUBLIC DRIVER HEAT MAP =================
  if (slideIndex === 8) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={Flame}
          badgeEn="Module 3 • PUB (30 Requirements)"
          badgeAr="الوحدة 3 • سائق الميكروباص (30 متطلباً)"
          titleEn="Real-Time Demand Heat Map & Microbus Route Coordination"
          titleAr="الخريطة الحرارية اللحظية وتنسيق مسارات الميكروباصات"
          subtitleEn="Weighted by actual passenger seat count (excluding cancelled/completed/expired requests) with live route sharing and capacity limits."
          subtitleAr="تُحسب بعدد الركاب الفعلي (مع استبعاد الملغاة والمكتملة والمنتهية) مع مشاركة المسار وحد السعة القصوى للمركبة."
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'PUB-FR-07',
              en: 'Headcount Demand (Seats, Not Requests) + Excludes Inactive',
              ar: 'الطلب بعدد المقاعد وليس عدد الطلبات + استبعاد غير النشط',
            },
            {
              req: 'PUB-FR-13',
              en: '"Needs Bus" Alerts Balance Supply vs. High-Demand Stops',
              ar: 'تنبيهات «محتاج باص» لتوزيع المركبات على المناطق الناقصة',
            },
            {
              req: 'PUB-DR-08',
              en: 'Preview & Share Planned Routes + Max Capacity Guard (14)',
              ar: 'معاينة ونشر المسار مع منع تجاوز السعة القصوى (14 راكب)',
            },
          ].map((c) => (
            <div key={c.req} className="bg-white rounded-xl border border-gray-200 p-2.5 shadow-sm space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-700 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer module="PUB" />
      </div>
    );
  }

  // ================= SLIDE 10: MODULE 4 — PRIVATE DRIVER DASHBOARD =================
  if (slideIndex === 9) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={MapPin}
          badgeEn="Module 4 • PRIV (21 Requirements)"
          badgeAr="الوحدة 4 • السائق الخاص (21 متطلباً)"
          titleEn="Private Driver Dashboard, Concurrency Guard & Trip Lifecycle"
          titleAr="لوحة السائق الخاص، منع تعارض الحجز، ودورة حياة الرحلة"
          subtitleEn="Drivers view requests, accept or counteroffer within 2 seconds, cannot claim locked/cancelled rides, and advance Confirmed → Started → Completed."
          subtitleAr="استعراض الطلبات، القبول أو التفاوض خلال ثانيتين، حظر الطلبات المحجوزة/الملغاة، وتحديث حالة الرحلة حتى الإتمام."
        />

        <div className="grid grid-cols-3 gap-2">
          {[
            {
              req: 'PRIV-FR-04',
              en: 'Accept, Decline, Cancel or Submit Counteroffer',
              ar: 'قبول أو رفض أو إلغاء أو إرسال عرض سعر مقابل',
            },
            {
              req: 'PRIV-FR-10',
              en: 'Concurrency Guard Blocks Assigned / Cancelled Requests',
              ar: 'حماية التزامن تمنع قبول أي طلب محجوز أو ملغي',
            },
            {
              req: 'PRIV-FR-07',
              en: 'Strict Status Transitions: Confirmed → Started → Completed',
              ar: 'انتقالات حالة منظمة: مؤكدة ← بدأت ← مكتملة',
            },
          ].map((c) => (
            <div key={c.req} className="svnu-warm-card rounded-xl border border-[#b8860b]/40 p-2.5 space-y-1">
              <ReqBadge id={c.req} compact />
              <p className="text-[11px] font-semibold text-gray-800 leading-snug">
                {isAr ? c.ar : c.en}
              </p>
            </div>
          ))}
        </div>

        <ModuleReqExplorer module="PRIV" />
      </div>
    );
  }

  // ================= SLIDE 11: NFR & DOMAIN RULES LAB =================
  if (slideIndex === 10) {
    return (
      <div className="space-y-3.5 animate-slide-in">
        <SlideHeader
          icon={Gauge}
          badgeEn="Quality Attributes & Regulations"
          badgeAr="المتطلبات غير الوظيفية والقيود المجالية"
          titleEn="28 Non-Functional & 25 Domain Requirements Verified Live"
          titleAr="التحقق الحي من 28 متطلباً غير وظيفي وـ 25 قيداً مجالياً"
          subtitleEn="Use the NFR Lab inside the phone to trigger network drops, inspect phone privacy masking, and toggle Arabic/English RTL."
          subtitleAr="استخدم مختبر الجودة داخل الهاتف لمحاكاة انقطاع الشبكة، فحص إخفاء رقم الهاتف، وتبديل اللغة والاتجاه لحظياً."
        />

        <div className="grid grid-cols-2 gap-2.5">
          {[
            {
              icon: Gauge,
              titleEn: 'Performance & Real-Time SLAs',
              titleAr: 'الأداء وزمن الاستجابة اللحظي',
              descEn: 'Private actions ≤ 2s (PRIV-NFR-01); Search & Map & Heat Map updates ≤ 5s; GPS refresh every 10s.',
              descAr: 'معالجة الملاكي ≤ 2 ثانية؛ البحث والخريطة الحرارية ≤ 5 ثوانٍ؛ تحديث GPS كل 10 ثوانٍ.',
              ids: ['PRIV-NFR-01', 'PASS-NFR-03', 'PUB-NFR-01', 'PUB-NFR-02'],
            },
            {
              icon: Lock,
              titleEn: 'Security, Privacy & RBAC',
              titleAr: 'الأمان والخصوصية والصلاحيات',
              descEn: 'Salted password hashes, HTTPS transport, time- & attempt-limited OTP, strict RBAC, post-confirmation calling only.',
              descAr: 'تشفير كلمات المرور، HTTPS، قيود OTP، صلاحيات RBAC، وإخفاء رقم الهاتف حتى التأكيد.',
              ids: ['AUTH-NFR-01', 'AUTH-NFR-03', 'AUTH-NFR-04', 'PASS-NFR-02'],
            },
            {
              icon: Radio,
              titleEn: 'Reliability & Fault Recovery',
              titleAr: 'الاعتمادية والتعافي من الأعطال',
              descEn: 'Recovers from temporary drops without losing confirmed rides or routes; prevents conflicting assignments.',
              descAr: 'استعادة تلقائية بعد انقطاع الشبكة دون فقدان الرحلات أو المسارات، ومنع تعارض التعيين.',
              ids: ['PASS-NFR-06', 'PUB-NFR-05', 'PRIV-NFR-03', 'PRIV-NFR-06'],
            },
            {
              icon: Building2,
              titleEn: 'Usability, Bilingual & SVNU Modularity',
              titleAr: 'سهولة الاستخدام والتوسع والدمج مع SVNU',
              descEn: 'Arabic/English RTL+LTR, responsive mobile PWA, concurrent driver scalability & modular Laravel/API architecture.',
              descAr: 'دعم عربي/إنجليزي كامل، توافق الهواتف، دعم السائقين المتزامنين، ومعمارية معيارية لبوابة SVNU.',
              ids: ['PASS-NFR-07', 'PUB-NFR-09', 'PRIV-NFR-05'],
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.titleEn} className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-xs font-bold text-gray-900">
                    {isAr ? card.titleAr : card.titleEn}
                  </h2>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {isAr ? card.descAr : card.descEn}
                </p>
                <div className="flex flex-wrap gap-1">
                  {card.ids.map((id) => (
                    <ReqBadge key={id} id={id} compact />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= SLIDE 12: MVP VS FUTURE & LIVE FREE-PLAY DEMO =================
  return (
    <div className="space-y-4 animate-slide-in">
      <SlideHeader
        icon={Rocket}
        badgeEn="Roadmap & Live Q&A"
        badgeAr="خارطة الطريق والتجربة الحرة للمناقشة"
        titleEn="MVP Delivered vs. Future Scope — Ready for Live Q&A"
        titleAr="ما تم إنجازه في الـ MVP مقابل المرحلة القادمة — جاهزون للمناقشة"
        subtitleEn="Clear boundary between our 100 implemented MVP requirements and deferred post-MVP enhancements."
        subtitleAr="فصل واضح بين 100 متطلب مكتمل في الـ MVP والمميزات المؤجلة للتطوير المستقبلي ودمج البوابة الكامل."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Delivered MVP */}
        <div className="bg-white rounded-2xl border-2 border-emerald-600/40 p-3.5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-sm font-bold">
              {isAr ? 'نطاق الـ MVP الحالي (100 متطلب)' : 'In-Scope MVP (100 Requirements)'}
            </h2>
          </div>
          <ul className="space-y-1.5 text-xs text-gray-700">
            {[
              ['Role Auth, OTP Security & Admin Driver Approval Gate', 'تسجيل الأدوار، أمان OTP، وبوابة اعتماد السائقين'],
              ['Private Ride inDrive Negotiation + Single-Driver Lock', 'تفاوض الرحلات الخاصة + التعيين الحصري لسائق واحد'],
              ['Public "Need a Ride" + Seat Headcount Heat Map + "تمام"', 'طلب الميكروباص + الخريطة الحرارية بالمقاعد + «تمام»'],
              ['GPS Route Sharing, Capacity Guard & SVNU Portal PWA UI', 'مشاركة المسار، حد السعة، وهوية بوابة جامعة جنوب الوادي'],
            ].map(([en, ar]) => (
              <li key={en} className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{isAr ? ar : en}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Future Requirements (explicitly from Requirements_2.pdf page 9 + elsekka.docx) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-gray-800">
            <Clock className="w-5 h-5 text-[#886717]" aria-hidden="true" />
            <h2 className="text-sm font-bold">
              {isAr ? 'المتطلبات المستقبلية (خارج الـ MVP)' : 'Future Requirements (Not in MVP)'}
            </h2>
          </div>
          <div className="space-y-1.5">
            {FUTURE_REQUIREMENTS.map((fr) => (
              <div key={fr.id} className="flex items-start gap-2 text-[11px]">
                <ReqBadge id={fr.id} compact />
                <span className="text-gray-700 font-semibold">
                  {isAr ? fr.titleAr : fr.titleEn}
                </span>
              </div>
            ))}
            <p className="text-[11px] text-gray-500 pt-1 border-t border-gray-100">
              {isAr
                ? '+ اشتراك السائق الشهري (elsekka.docx §6.2)، شاشات Onboarding، والربط الإنتاجي مع Laravel API في portal-svnu.qena-univ.net.'
                : '+ Driver Subscription (elsekka.docx §6.2), Onboarding walkthrough, and live Laravel API SSO on portal-svnu.qena-univ.net.'}
            </p>
          </div>
        </div>
      </div>

      {/* Live Committee Free-Play Launcher */}
      <div className="svnu-hero-bg svnu-hero-dots rounded-2xl p-4 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#d6ae47]">
            {isAr ? 'وضع التجربة الحرة للجنة المناقشة' : 'Committee Free-Play Sandbox'}
          </p>
          <p className="text-sm font-bold mt-0.5">
            {isAr
              ? 'جرّب أي دور في «على السكة — Al-Sekka» مباشرة من الهاتف!'
              : 'Jump into any live role inside على السكة — Al-Sekka now!'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { screen: 'portal', en: 'SVNU Portal', ar: 'بوابة SVNU' },
            { screen: 'pass-public', en: 'Need a Ride', ar: 'طلب ميكروباص' },
            { screen: 'pub-driver', en: 'Heat Map', ar: 'خريطة حرارية' },
            { screen: 'priv-driver', en: 'Private Drv', ar: 'سائق ملاكي' },
          ].map((btn) => (
            <button
              key={btn.screen}
              type="button"
              onClick={() => {
                setFreePlay(true);
                setPhoneScreen(btn.screen);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#d6ae47] hover:bg-[#c49d35] text-[#1f2933] text-xs font-extrabold transition-colors"
            >
              {isAr ? btn.ar : btn.en}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

