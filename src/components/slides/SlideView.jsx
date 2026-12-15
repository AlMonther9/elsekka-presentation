import React from 'react';
import {
  Sparkles,
  Clock,
  Car,
  Bus,
  Flame,
  ShieldCheck,
  Users,
  MapPin,
  Banknote,
  CheckCircle2,
  HeartHandshake,
  Phone,
  Compass,
  Building2,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { TEAM_MEMBERS } from '../../data/i18n.js';
import SvnuCrest from '../SvnuCrest.jsx';

function StoryHeader({ icon: Icon, tagEn, tagAr, titleEn, titleAr, leadEn, leadAr }) {
  const { isAr } = useApp();
  return (
    <div className="space-y-2">
      <div className="inline-flex items-center gap-2">
        <span className="h-9 w-9 rounded-xl bg-[#886717]/10 text-[#886717] flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-bold text-[#886717] bg-[#886717]/10 px-3 py-0.5 rounded-full">
          {isAr ? tagAr : tagEn}
        </span>
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
        {isAr ? titleAr : titleEn}
      </h1>
      <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
        {isAr ? leadAr : leadEn}
      </p>
    </div>
  );
}

export default function SlideView() {
  const { isAr, slideIndex, setFreePlay, setPhoneScreen } = useApp();

  // ================= SLIDE 1: WELCOME & VISION =================
  if (slideIndex === 0) {
    return (
      <div className="space-y-5 animate-slide-in">
        <div className="svnu-hero-bg svnu-hero-dots rounded-3xl p-6 sm:p-7 text-white shadow-xl relative overflow-hidden">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="inline-flex items-center gap-2 svnu-badge-pill rounded-full px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#d6ae47] animate-pulse" aria-hidden="true" />
              <span>
                {isAr
                  ? 'جامعة جنوب الوادي الأهلية • قنا'
                  : 'South Valley National University • Qena'}
              </span>
            </div>
            <div className="h-14 w-14 rounded-2xl bg-white p-1 shadow-lg ring-4 ring-[#b8860b]/35 shrink-0">
              <SvnuCrest size={48} />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            على السكة <span className="text-[#d6ae47]">— Al-Sekka</span>
          </h1>
          <p className="text-base sm:text-lg font-semibold text-[#f3d98b] mt-2">
            {isAr
              ? '«مشوارك للجامعة مش لازم يكون أصعب جزء في يومك.»'
              : '“Getting to university shouldn’t be the hardest part of your day.”'}
          </p>
          <p className="text-sm text-gray-200 mt-2.5 leading-relaxed max-w-2xl">
            {isAr
              ? 'فكرة بسيطة وذكية تربط طلاب قنا وجامعة جنوب الوادي بسائقي الميكروباص والملاكي في لحظتها — عشان تقلل الانتظار، وتوجّه العربيات لأماكن الطلاب فعلاً، وتشتغل مباشرة جوه بوابة الجامعة.'
              : 'A simple, everyday ride app connecting Qena & SVNU students with verified microbuses and private cars in real time—cutting down long waits and living right inside the university student portal.'}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-semibold">
              {isAr ? '🚐 ميكروباصات منظمة بدون تكدس' : '🚐 Smarter Microbuses'}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-semibold">
              {isAr ? '🚗 ملاكي بالسعر اللي يناسبك' : '🚗 Fair-Price Private Cars'}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-[#d6ae47] text-[#1f2933] font-extrabold">
              {isAr ? '🎓 جاهز جوه بوابة SVNU' : '🎓 Built for the SVNU Portal'}
            </span>
          </div>
        </div>

        {/* Team Members Strip */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center">
                <Users className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-gray-900">
                {isAr ? 'صُمم بأيدي طلاب جامعة جنوب الوادي الأهلية' : 'Created by Our SVNU Student Team'}
              </h2>
            </div>
            <span className="text-[11px] font-bold text-[#886717]">
              {isAr ? 'جرّب التطبيق في الهاتف ←' : 'Try the live app on the right →'}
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

  // ================= SLIDE 2: THE DAILY STRUGGLE =================
  if (slideIndex === 1) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={Clock}
          tagEn="Why We Built This"
          tagAr="ليه فكرنا في المشروع؟"
          titleEn="Every Student and Driver in Qena Knows This Feeling"
          titleAr="مشكلة بنعيشها كل يوم الصبح في شوارع قنا"
          leadEn="It isn’t that there aren’t enough microbuses—it’s that riders and drivers simply can’t see each other."
          leadAr="المشكلة مش إن العربيات قليلة.. المشكلة إن الطالب واقف مستني، والسائق بيلف يدور على ركاب، والاتنين مش شايفين بعض!"
        />

        <div className="space-y-3">
          {[
            {
              emoji: '⏳',
              titleEn: 'Standing in the Sun, Guessing When a Bus Will Come',
              titleAr: 'انتظار طويل بدون ما تعرف العربية جاية إمتى',
              descEn: 'Students at El-Saa Square, Qena Train Station, or Campus Gates wait 20–40 minutes wondering if they’ll miss their lecture.',
              descAr: 'الطلاب بيقفوا بالساعات عند ميدان الساعة أو محطة القطار أو بوابة الجامعة، وأحياناً الميكروباص مبيجيش خالص.',
            },
            {
              emoji: '🚐',
              titleEn: 'Microbuses All Crowd the Same Street',
              titleAr: 'كل الميكروباصات بتروح نفس المكان بالصدفة',
              descEn: 'Without coordination, 4 empty buses head to one stop while 15 students are stuck waiting just five minutes away.',
              descAr: 'مفيش تنسيق بين السائقين؛ تلاقي 4 ميكروباصات واقفة في حتة فاضية، ومكان تاني فيه زحمة طلاب ومفيش عربية!',
            },
            {
              emoji: '🚗',
              titleEn: 'Late for Class With Friends? Finding a Fair Car Is Hard',
              titleAr: 'متأخر على المحاضرة أنت وصحابك ومحتاج ملاكي بسعر عادل',
              descEn: 'When you need a private ride to campus quickly, haggling on the street wastes time and feels uncomfortable.',
              descAr: 'لما تكون مستعجل أو عايز تشترك في عربية ملاكي مع صحابك، صعب تلاقي سائق موثوق وبسعر واضح من غير جدال.',
            },
          ].map((card) => (
            <div
              key={card.titleEn}
              className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex items-start gap-3.5"
            >
              <div className="h-11 w-11 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-xl shrink-0">
                <span aria-hidden="true">{card.emoji}</span>
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  {isAr ? card.titleAr : card.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-relaxed">
                  {isAr ? card.descAr : card.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="svnu-warm-card rounded-xl border border-[#b8860b]/40 px-4 py-2.5 text-xs font-bold text-[#886717]">
          {isAr
            ? '👈 جرّب الضغط على «مع على السكة» في الهاتف لمشاهدة الفرق فوراً!'
            : '👉 Tap “With Al-Sekka” inside the phone to see the difference right away!'}
        </div>
      </div>
    );
  }

  // ================= SLIDE 3: ONE APP, TWO WAYS TO RIDE =================
  if (slideIndex === 2) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={Sparkles}
          tagEn="The Simple Idea"
          tagAr="الفكرة في جملة واحدة"
          titleEn="One Simple App, Two Everyday Ways to Get There"
          titleAr="تطبيق واحد.. يديك اختيارين لكل مشوار"
          leadEn="Whether you want a quick budget microbus or a private car with friends, على السكة — Al-Sekka puts both in your pocket."
          leadAr="سواء محتاج ميكروباص اقتصادي سريع أو عربية ملاكي ليك أنت وصحابك، «على السكة — Al-Sekka» بيجمع الاتنين في شاشة واحدة سهلة."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="svnu-warm-card rounded-2xl border-2 border-[#886717]/40 p-5 shadow-sm space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-[#886717] text-white flex items-center justify-center shadow-sm">
              <Car className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">
                {isAr ? 'ملاكي — سعرك وبراحتك' : 'Private Car — Your Price'}
              </h2>
              <p className="text-xs font-bold text-[#886717] mt-0.5">
                {isAr ? 'مثالي لو مستعجل أو راكب مع صحابك' : 'Best when in a hurry or splitting with friends'}
              </p>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-gray-700">
              <li>✓ {isAr ? 'اكتب السعر اللي يناسبك زي فكرة inDrive' : 'Enter the price you want to pay'}</li>
              <li>✓ {isAr ? 'شوف عروض السائقين القريبين واختار الأنسب' : 'Compare nearby drivers & pick who you like'}</li>
              <li>✓ {isAr ? 'توصيل مباشر لبوابة الجامعة بأمان' : 'Direct drop-off right at the campus gate'}</li>
            </ul>
          </div>

          <div className="svnu-dark-card rounded-2xl p-5 text-white shadow-lg space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-[#d6ae47] text-[#1f2933] flex items-center justify-center shadow-sm">
              <Bus className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                {isAr ? 'ميكروباص — الزحمة توصل للسائق' : 'Microbus — Smart Shared Ride'}
              </h2>
              <p className="text-xs font-bold text-[#d6ae47] mt-0.5">
                {isAr ? 'أوفر وأسرع طريقة يومية لكل الطلاب' : 'Fast, 5–6 EGP everyday commute'}
              </p>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-gray-200">
              <li>✓ {isAr ? 'اضغط زرار واحد «Need a Ride» من محطتك' : 'Tap “Need a Ride” from any Qena stop'}</li>
              <li>✓ {isAr ? 'الميكروباصات تشوف عدد الطلاب وتتحرك ليكم' : 'Microbuses see waiting students & head straight there'}</li>
              <li>✓ {isAr ? 'لما تركب تضغط «تمام» عشان الكل يفضل محدّث' : 'Tap “تمام” when you board so counts stay live'}</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-3.5 flex items-center gap-3 shadow-sm">
          <Building2 className="w-6 h-6 text-[#886717] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-gray-700">
            <strong className="text-gray-900">
              {isAr ? 'الجميل في الموضوع: ' : 'Best part: '}
            </strong>
            {isAr
              ? 'الطالب مش هيحتاج ينزل تطبيقات معقدة — يقدر يفتحه مباشرة من بوابة جامعة جنوب الوادي الأهلية اللي بيستخدمها كل يوم!'
              : 'Students don’t even need a separate routine—على السكة fits right inside the SVNU Student Portal they already use every day!'}
          </p>
        </div>
      </div>
    );
  }

  // ================= SLIDE 4: PRIVATE RIDE STORY =================
  if (slideIndex === 3) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={Car}
          tagEn="How It Works • Private Car"
          tagAr="إزاي بتشتغل الرحلة الخاصة (ملاكي)؟"
          titleEn="Name Your Price, Pick Your Driver, Ride With Peace of Mind"
          titleAr="حدد سعرك، اختار السائق اللي يريحك، وانطلق بأمان"
          leadEn="No surprise surge prices and no awkward haggling—both you and the driver agree upfront before the trip starts."
          leadAr="مفيش مفاجآت في الأجرة ولا فصال في الشارع — بتتفقوا على السعر بوضوح قبل ما العربية تتحرك."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              step: '1',
              icon: MapPin,
              titleEn: 'Pick Your Stops',
              titleAr: 'حدد مكانك ووجهتك',
              descEn: 'Tap where you are (like El-Saa Square) and where you’re going (SVNU Gate) on the Qena map.',
              descAr: 'اضغط على مكانك الحالي في قنا ووجهتك على الخريطة بكل بساطة.',
            },
            {
              step: '2',
              icon: Banknote,
              titleEn: 'Set Your Fair Price',
              titleAr: 'اكتب السعر المناسب لك',
              descEn: 'Type what you want to pay—like 30 EGP. Nearby drivers accept or suggest a close offer.',
              descAr: 'اكتب السعر اللي شايفه مناسب (مثلاً 30 ج.م)، والسائقين القريبين يقبلوا أو يقترحوا سعر قريب.',
            },
            {
              step: '3',
              icon: Phone,
              titleEn: 'Confirm & Track Live',
              titleAr: 'أكّد وتابع العربية لحظة بلحظة',
              descEn: 'Pick your favorite offer. The price locks, you see the car moving on the map, and calling unlocks.',
              descAr: 'اختار العرض اللي يعجبك؛ السعر بيتثبت، وتشوف العربية جايالك على الخريطة، ويتفتح زر الاتصال.',
            },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="h-8 w-8 rounded-xl bg-[#886717] text-white text-sm font-extrabold flex items-center justify-center">
                    {s.step}
                  </span>
                  <Icon className="w-5 h-5 text-[#886717]" aria-hidden="true" />
                </div>
                <h2 className="text-sm font-bold text-gray-900">
                  {isAr ? s.titleAr : s.titleEn}
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isAr ? s.descAr : s.descEn}
                </p>
              </div>
            );
          })}
        </div>

        <div className="svnu-warm-card rounded-2xl border border-[#b8860b]/40 p-4 flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#886717] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-gray-800">
            <strong>{isAr ? 'جرّب بنفسك الآن: ' : 'Try it live right now: '}</strong>
            {isAr
              ? 'اضغط علامة الصح الخضراء ✓ على أي عرض سائق في الهاتف لتشاهد تثبيت السعر وظهور زر الاتصال وتتبع العربية!'
              : 'Tap the green checkmark ✓ on either driver offer in the phone to watch the price lock, car appear on the map, and Call button unlock!'}
          </p>
        </div>
      </div>
    );
  }

  // ================= SLIDE 5: PUBLIC MICROBUS STORY =================
  if (slideIndex === 4) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={Bus}
          tagEn="How It Works • Microbus"
          tagAr="إزاي بيشتغل الميكروباص الذكي؟"
          titleEn='Tap “Need a Ride”, Then Tap “تمام” When You Board'
          titleAr='زرار واحد «Need a Ride».. ولما تركب اضغط «تمام»!'
          leadEn="This is the heart of على السكة — turning invisible students at Qena stops into a live signal that guides microbuses right to you."
          leadAr="دي أجمل فكرة في «على السكة» — بدل ما تستنى في صمت، بضغطة واحدة بتعرّف كل الميكروباصات إن فيه طلاب هنا!"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              step: '1',
              titleEn: 'Pick How Many Seats',
              titleAr: 'حدد عدد المقاعد',
              descEn: 'Going alone or with 3 classmates? Pick 1–6 seats so drivers know the real crowd size.',
              descAr: 'واقف لوحدك ولا مع 3 من صحابك؟ حدد العدد عشان السائقين يعرفوا الحجم الحقيقي للزحمة.',
            },
            {
              step: '2',
              titleEn: 'Tap “Need a Ride”',
              titleAr: 'اضغط Need a Ride',
              descEn: 'Your stop immediately lights up on every nearby microbus driver’s screen—plus you see bus ETAs & 5–6 EGP fares.',
              descAr: 'محطتك بتنور فوراً عند كل سائقي الميكروباص القريبين، وتشوف أقرب ميكروباص والأجرة (5–6 ج.م).',
            },
            {
              step: '3',
              titleEn: 'Board & Tap “تمام”',
              titleAr: 'اركب واضغط «تمام»',
              descEn: 'The moment you hop on, tap “تمام”. Your seats disappear from the map so extra buses head to stops that still need help!',
              descAr: 'أول ما الميكروباص يوصل وتركب، اضغط «تمام» — العدد بيقل لحظياً فباقي الميكروباصات تروح للمحطات التانية!',
            },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-2">
              <span className="h-8 w-8 rounded-xl bg-[#d6ae47] text-[#1f2933] text-sm font-extrabold flex items-center justify-center">
                {s.step}
              </span>
              <h2 className="text-sm font-bold text-gray-900">
                {isAr ? s.titleAr : s.titleEn}
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isAr ? s.descAr : s.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="svnu-dark-card rounded-2xl p-4 text-white flex items-center gap-3 shadow-md">
          <CheckCircle2 className="w-6 h-6 text-[#d6ae47] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-gray-200">
            <strong className="text-[#d6ae47]">{isAr ? 'جربها دلوقتي وشوف السحر: ' : 'Try the live magic: '}</strong>
            {isAr
              ? 'اطلب 4 مقاعد في ميدان الساعة واضغط Need a Ride، وبعدها افتح الشريحة الجاية (شاشة السائق) وشوف ميدان الساعة بقى أحمر لحظياً!'
              : 'Request 4 seats at El-Saa Square and tap “Need a Ride”, then move to the next slide to watch El-Saa Square turn Red on the driver’s map live!'}
          </p>
        </div>
      </div>
    );
  }

  // ================= SLIDE 6: FOR MICROBUS DRIVERS =================
  if (slideIndex === 5) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={Flame}
          tagEn="Why Microbus Drivers Love It"
          tagAr="مكسب كبير لسائق الميكروباص"
          titleEn="Less Empty Driving, Faster Trips, Better Daily Income"
          titleAr="لفّ أقل على الفاضي، حمولة أسرع، ورزق أكتر كل يوم"
          leadEn="على السكة isn’t just for students—it gives Qena’s microbus drivers superpowers to see where riders are and work together."
          leadAr="«على السكة» مش للطالب بس — ده بيساعد سائق الميكروباص يعرف فين الزباين بالظبط من غير ما يحرق بنزين على الفاضي."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              icon: Flame,
              titleEn: 'Color-Coded Crowd Map',
              titleAr: 'خريطة ألوان واضحة لأماكن الزحام',
              descEn: 'One glance tells the whole story: Red means lots of students waiting, Amber means medium, Green means quiet.',
              descAr: 'بنظرة واحدة السائق يعرف الصورة كاملة: الأحمر زحام كبير، البرتقالي متوسط، والأخضر خفيف.',
            },
            {
              icon: Compass,
              titleEn: 'No More Clashing on the Same Street',
              titleAr: 'تنسيق ذكي بين الميكروباصات',
              descEn: 'Drivers share where they’re heading in one tap—so other drivers pick different busy stops instead of competing at the same corner.',
              descAr: 'السائق بيشارك خط سيره بضغطة واحدة، فباقي الميكروباصات تعرف إنه رايح هناك وتتوزع على المحطات التانية.',
            },
            {
              icon: Bus,
              titleEn: 'Instant “Busy Stop” Tips',
              titleAr: 'تنبيهات للمحطات المحتاجة ميكروباص',
              descEn: 'The app highlights stops with lots of students and zero nearby buses—tap “Go Here” to fill up fast.',
              descAr: 'التطبيق بيرشح للسائق المحطة اللي فيها طلاب كتير ومفيش عندها ميكروباصات عشان يملأ أسرع.',
            },
            {
              icon: Users,
              titleEn: 'Easy Seat Counter',
              titleAr: 'متابعة سهلة لعدد الكراسي الفاضية',
              descEn: 'Drivers keep track of filled seats (up to 14) so students know which incoming microbus actually has room!',
              descAr: 'السائق يتابع عدد الركاب (حتى 14 كرسي) عشان الطلاب يعرفوا الميكروباص اللي فيه أماكن فاضية.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.titleEn} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-bold text-gray-900">
                    {isAr ? item.titleAr : item.titleEn}
                  </h2>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= SLIDE 7: FOR PRIVATE CAR DRIVERS =================
  if (slideIndex === 6) {
    return (
      <div className="space-y-5 animate-slide-in">
        <StoryHeader
          icon={HeartHandshake}
          tagEn="Why Private Drivers Love It"
          tagAr="لسائق العربية الملاكي"
          titleEn="Steady Campus Trips With Clear, Respectful Agreements"
          titleAr="مشاوير يومية مضمونة مع طلاب الجامعة وباتفاق واضح"
          leadEn="Car owners in Qena see real student requests nearby, choose the rides that suit their route, and agree on the fare before moving."
          leadAr="أصحاب العربيات الملاكي في قنا بيشوفوا طلبات الطلاب القريبين منهم، ويختاروا المشوار المناسب لهم وبسعر عادل."
        />

        <div className="space-y-3">
          {[
            {
              num: '01',
              titleEn: 'Everything Clear Upfront',
              titleAr: 'كل التفاصيل واضحة قدامك قبل ما تقبل',
              descEn: 'See the student’s pickup stop, destination, time, and offered price before deciding—zero guessing.',
              descAr: 'بتشوف مكان الطالب، وجهته، الوقت، والسعر المقترح قبل ما تاخد قرارك.',
            },
            {
              num: '02',
              titleEn: 'Accept Directly or Suggest Your Price',
              titleAr: 'اقبل فوراً أو اقترح سعر تاني بكل مرونة',
              descEn: 'Happy with 30 EGP? Tap Accept. Prefer 35 EGP? Send a friendly counter-offer in one tap.',
              descAr: 'السعر مناسبك؟ اضغط «اقبل». حابب تزود 5 جنيه؟ ابعت اقتراحك بضغطة واحدة والطالب يرد عليك.',
            },
            {
              num: '03',
              titleEn: 'Smooth Trip From Pickup to Campus Gate',
              titleAr: 'رحلة منظمة من أول ما تقبل لحد الوصول',
              descEn: 'Once confirmed, call the rider directly, tap Start Trip when they hop in, and Finish Trip at SVNU Gate.',
              descAr: 'بمجرد التأكيد تقدر تتصل بالطالب، وتضغط «ابدأ الرحلة»، ولما توصلوا بالسلامة تضغط «وصلنا».',
            },
          ].map((row) => (
            <div
              key={row.num}
              className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex items-start gap-3.5"
            >
              <span className="h-10 w-10 rounded-xl bg-[#1a1a1a] text-[#d6ae47] font-extrabold text-sm flex items-center justify-center shrink-0">
                {row.num}
              </span>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-gray-900">
                  {isAr ? row.titleAr : row.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5 leading-relaxed">
                  {isAr ? row.descAr : row.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ================= SLIDE 8: TRUST, SAFETY & WHAT'S NEXT =================
  return (
    <div className="space-y-4 animate-slide-in">
      <StoryHeader
        icon={ShieldCheck}
        tagEn="Safety, Trust & Future"
        tagAr="الأمان.. الثقة.. والخطوة الجاية"
        titleEn="Designed for Peace of Mind — Built to Grow With Qena"
        titleAr="راحة بال للطالب وولي الأمر.. ومصمم ليكبر مع قنا"
        leadEn="Safety isn’t an afterthought: every ride happens between verified university riders and approved local drivers."
        leadAr="الأمان عندنا أساس مش إضافة: كل رحلة بتتم بين طلاب الجامعة وسائقين موثّقين ومعتمدين مسبقاً."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          {
            icon: ShieldCheck,
            titleEn: 'Every Driver Is Approved First',
            titleAr: 'مراجعة واعتماد كل سائق قبل العمل',
            descEn: 'No driver can pick up a single student until their ID, driving license, and car registration are reviewed and approved.',
            descAr: 'لا يُسمح لأي سائق باستقبال طلبات قبل مراجعة هويته ورخصته وأوراق سيارته واعتماده رسمياً.',
          },
          {
            icon: Phone,
            titleEn: 'Privacy Until You Confirm',
            titleAr: 'خصوصية رقمك محفوظة دايماً',
            descEn: 'Your phone number stays completely hidden while browsing—and is only shared with the single driver you choose.',
            descAr: 'رقم تليفونك بيفضل مخفي تماماً ومبيظهرش إلا للسائق الواحد اللي اخترته بنفسك بعد تأكيد المشوار.',
          },
          {
            icon: Building2,
            titleEn: 'Ready for the SVNU Student Portal',
            titleAr: 'هوية واحدة مع بوابة جامعة جنوب الوادي',
            descEn: 'Designed in the exact look and feel of portal-svnu.qena-univ.net so the university can launch it seamlessly for students.',
            descAr: 'مصمم بنفس ألوان وتجربة بوابة الجامعة الإلكترونية ليكون سهل الدمج والإطلاق لكل طلاب الجامعة.',
          },
          {
            icon: Star,
            titleEn: 'Coming Soon as We Grow',
            titleAr: 'القادم في المرحلة الثانية',
            descEn: 'Past trip history, 5-star ratings for drivers & riders, and simple monthly plans to reward active Qena drivers.',
            descAr: 'سجل الرحلات السابقة، نظام تقييم بالنجوم للسائقين والركاب، وباقات اشتراك بسيطة ومربحة للسائقين.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.titleEn} className="bg-white rounded-2xl border border-gray-200 p-3.5 shadow-sm space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="text-sm font-bold text-gray-900">
                  {isAr ? card.titleAr : card.titleEn}
                </h2>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                {isAr ? card.descAr : card.descEn}
              </p>
            </div>
          );
        })}
      </div>

      {/* Warm Closing CTA Banner */}
      <div className="svnu-hero-bg svnu-hero-dots rounded-2xl p-4 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#d6ae47]">
            {isAr ? 'شكراً لحسن استماعكم!' : 'Thank You for Listening!'}
          </p>
          <p className="text-base font-extrabold mt-0.5">
            {isAr
              ? 'على السكة — Al-Sekka • معاً نخلّي مشوار الجامعة أسهل كل يوم'
              : 'على السكة — Al-Sekka • Making every campus commute effortless'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { screen: 'portal', en: 'SVNU Portal', ar: 'بوابة الجامعة' },
            { screen: 'pass-public', en: 'Try Microbus', ar: 'جرّب الميكروباص' },
            { screen: 'pub-driver', en: 'Crowd Map', ar: 'خريطة الزحام' },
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
