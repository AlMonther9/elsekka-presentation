import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  Smartphone,
  User,
  Car,
  KeyRound,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function AuthScreen() {
  const {
    isAr,
    auth,
    setAuth,
    otpState,
    setOtpState,
    activeTraceTarget,
    showToast,
  } = useApp();

  const [tab, setTab] = useState('register'); // register | login | profile | recover
  const [role, setRole] = useState('passenger');
  const [nameInput, setNameInput] = useState(isAr ? 'رحاب أحمد عثمان' : 'Rehab Ahmed Othman');
  const [phoneInput, setPhoneInput] = useState('01098421190');
  const [otpInput, setOtpInput] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [editPhone, setEditPhone] = useState(auth.phone);
  const [phoneOtpNeeded, setPhoneOtpNeeded] = useState(false);

  // Sync sub-tab automatically when a specific AUTH requirement badge is clicked
  useEffect(() => {
    if (activeTraceTarget === 'auth-login') setTab('login');
    else if (activeTraceTarget === 'auth-recover') setTab('recover');
    else if (activeTraceTarget === 'auth-profile' || activeTraceTarget === 'auth-phone-change' || activeTraceTarget === 'auth-logout') {
      setTab('profile');
    } else if (activeTraceTarget === 'auth-role' || activeTraceTarget === 'auth-otp') {
      setTab('register');
      if (activeTraceTarget === 'auth-otp') setOtpStep(true);
    }
  }, [activeTraceTarget]);

  // Live OTP countdown timer (AUTH-NFR-03)
  useEffect(() => {
    if (!otpStep || otpState.verified || otpState.locked || otpState.secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setOtpState((prev) => ({
        ...prev,
        secondsLeft: Math.max(0, prev.secondsLeft - 1),
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpStep, otpState.verified, otpState.locked, otpState.secondsLeft, setOtpState]);

  const handleSendOtp = () => {
    setOtpStep(true);
    setOtpState({ code: '4829', attemptsLeft: 3, locked: false, secondsLeft: 60, verified: false });
    setOtpInput('');
    showToast(
      'OTP 4829 sent via HTTPS (valid 60s, max 3 attempts).',
      'تم إرسال رمز التحقق 4829 عبر HTTPS (صالح 60 ثانية، 3 محاولات).',
      'gold'
    );
  };

  const handleVerifyOtp = () => {
    if (otpState.locked || otpState.secondsLeft === 0) {
      showToast('OTP expired or locked — request a new code.', 'انتهت صلاحية الرمز أو تم القفل — أعد الإرسال.', 'error');
      return;
    }
    if (otpInput.trim() === otpState.code) {
      setOtpState((p) => ({ ...p, verified: true }));
      setAuth({
        isLoggedIn: true,
        role,
        userNameEn: nameInput || 'Rehab Ahmed',
        userNameAr: nameInput || 'رحاب أحمد',
        phone: phoneInput,
        svnuId: 'SVNU-2026-0412',
        linkedViaPortal: false,
      });
      showToast(
        `Verified! Registered as ${role.toUpperCase()} (AUTH-FR-01 & 02).`,
        `تم التحقق بنجاح! تم إنشاء الحساب بدور ${role === 'passenger' ? 'راكب' : 'سائق'}.`,
        'success'
      );
    } else {
      const left = otpState.attemptsLeft - 1;
      setOtpState((p) => ({ ...p, attemptsLeft: left, locked: left <= 0 }));
      showToast(
        left <= 0
          ? 'AUTH-NFR-03: Max OTP attempts exceeded — locked!'
          : `Wrong OTP (try 4829). ${left} attempts left.`,
        left <= 0
          ? 'AUTH-NFR-03: تجاوزت الحد الأقصى لمحاولات OTP — تم القفل!'
          : `رمز خاطئ (جرب 4829). متبقي ${left} محاولات.`,
        'error'
      );
    }
  };

  const hl = (t) => (activeTraceTarget === t ? 'trace-highlight' : '');

  return (
    <div className="flex flex-col min-h-full bg-[#f4f5f7]">
      {/* SVNU Charcoal-Gold Auth Header */}
      <div className="svnu-hero-bg text-white px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xs font-bold">على السكة — Al-Sekka</h2>
            <p className="text-[10px] text-[#d6ae47] font-semibold">
              {isAr ? 'المصادقة والملفات الشخصية (AUTH)' : 'Authentication & Profiles (AUTH)'}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold bg-black/40 border border-[#d6ae47]/40 text-[#d6ae47] ${hl('auth-security')}`}
          >
            <Lock className="w-2.5 h-2.5" aria-hidden="true" />
            HTTPS • bcrypt
          </span>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="bg-white border-b border-gray-200 px-2.5 py-1.5 grid grid-cols-4 gap-1">
        {[
          { id: 'register', en: 'Register', ar: 'تسجيل' },
          { id: 'login', en: 'Login', ar: 'دخول' },
          { id: 'profile', en: 'Profile', ar: 'ملفي' },
          { id: 'recover', en: 'Recover', ar: 'استعادة' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`py-1 rounded-lg text-[10px] font-bold transition-colors ${
              tab === item.id
                ? 'bg-[#886717] text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isAr ? item.ar : item.en}
          </button>
        ))}
      </div>

      <div className="p-3 space-y-2.5 flex-1">
        {/* REGISTER TAB */}
        {tab === 'register' && (
          <>
            <div className={`bg-white rounded-xl border border-gray-200 p-3 shadow-sm space-y-2.5 ${hl('auth-role')}`}>
              <p className="text-[11px] font-bold text-gray-800">
                {isAr ? '1. اختر نوع الحساب (AUTH-FR-01)' : '1. Select Account Role (AUTH-FR-01)'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('passenger')}
                  aria-pressed={role === 'passenger'}
                  className={`rounded-lg p-2 border text-center transition-all ${
                    role === 'passenger'
                      ? 'bg-[#886717]/10 border-[#886717] text-[#886717]'
                      : 'bg-gray-50 border-gray-200 text-gray-600'
                  }`}
                >
                  <User className="w-4 h-4 mx-auto mb-0.5" aria-hidden="true" />
                  <span className="text-[11px] font-bold block">
                    {isAr ? 'راكب (طالب)' : 'Passenger'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('driver')}
                  aria-pressed={role === 'driver'}
                  className={`rounded-lg p-2 border text-center transition-all ${
                    role === 'driver'
                      ? 'bg-[#886717]/10 border-[#886717] text-[#886717]'
                      : 'bg-gray-50 border-gray-200 text-gray-600'
                  }`}
                >
                  <Car className="w-4 h-4 mx-auto mb-0.5" aria-hidden="true" />
                  <span className="text-[11px] font-bold block">
                    {isAr ? 'سائق' : 'Driver'}
                  </span>
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="reg-name" className="block text-[10px] font-bold text-gray-700">
                  {isAr ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-xs text-gray-900 focus:border-[#886717] focus:ring-2 focus:ring-[#886717]/20"
                />
                <label htmlFor="reg-phone" className="block text-[10px] font-bold text-gray-700">
                  {isAr ? 'رقم الهاتف المحمول' : 'Mobile Number'}
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  dir="ltr"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-xs text-gray-900 focus:border-[#886717] focus:ring-2 focus:ring-[#886717]/20"
                />
              </div>

              <button
                type="button"
                onClick={handleSendOtp}
                className="w-full py-2 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-xs font-bold shadow-sm transition-colors"
              >
                {isAr ? 'إرسال رمز التحقق OTP' : 'Send OTP Verification Code'}
              </button>
            </div>

            {/* OTP Verification Box (AUTH-FR-02 & AUTH-NFR-03) */}
            {otpStep && (
              <div className={`bg-white rounded-xl border border-[#b8860b]/50 p-3 shadow-sm space-y-2 ${hl('auth-otp')}`}>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-[#886717] flex items-center gap-1">
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    {isAr ? 'تحقق OTP (الكود: 4829)' : 'Verify OTP (Code: 4829)'}
                  </span>
                  <span className="font-mono font-bold text-gray-700" dir="ltr">
                    {otpState.secondsLeft}s • {otpState.attemptsLeft}/3
                  </span>
                </div>

                {otpState.verified ? (
                  <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold bg-emerald-50 rounded-lg p-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'تم توثيق الرقم وإنشاء الحساب بنجاح!' : 'Mobile verified & account active!'}</span>
                  </div>
                ) : otpState.locked ? (
                  <div className="text-red-700 text-[11px] font-bold bg-red-50 rounded-lg p-2 space-y-1.5">
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'تم القفل بعد 3 محاولات خاطئة (AUTH-NFR-03)' : 'Locked after 3 wrong tries (AUTH-NFR-03)'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="text-[10px] underline text-[#886717]"
                    >
                      {isAr ? 'إعادة إرسال رمز جديد' : 'Resend fresh OTP'}
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-1.5">
                    <input
                      id="auth-otp-code"
                      name="otpCode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={4}
                      dir="ltr"
                      placeholder="4829"
                      aria-label="OTP code"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      className="flex-1 h-8 px-2.5 rounded-lg border border-gray-300 text-center font-mono font-bold text-xs tracking-widest"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyOtp}
                      className="px-3 rounded-lg bg-[#1a1a1a] hover:bg-[#2d2d2d] text-[#d6ae47] text-xs font-bold"
                    >
                      {isAr ? 'تأكيد' : 'Verify'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* LOGIN TAB (AUTH-FR-03 + SVNU SSO) */}
        {tab === 'login' && (
          <div className={`bg-white rounded-xl border border-gray-200 p-3.5 shadow-sm space-y-2.5 ${hl('auth-login')}`}>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-7 w-7 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-xs font-bold text-gray-900">
                {isAr ? 'تسجيل الدخول (AUTH-FR-03)' : 'Sign In (AUTH-FR-03)'}
              </h3>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-phone" className="block text-[10px] font-bold text-gray-700">
                {isAr ? 'رقم الهاتف' : 'Mobile Number'}
              </label>
              <input
                id="login-phone"
                type="tel"
                dir="ltr"
                defaultValue="01098421190"
                className="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-xs"
              />
              <label htmlFor="login-pass" className="block text-[10px] font-bold text-gray-700">
                {isAr ? 'كلمة المرور' : 'Password'}
              </label>
              <input
                id="login-pass"
                type="password"
                defaultValue="••••••••••"
                className="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setAuth((p) => ({ ...p, isLoggedIn: true }));
                showToast('Logged in securely (bcrypt hash verified).', 'تم تسجيل الدخول بأمان (تحقق مشفر).', 'success');
              }}
              className="w-full py-2 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-xs font-bold shadow-sm"
            >
              {isAr ? 'دخول برقم الهاتف' : 'Sign In with Mobile'}
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-gray-200" />
              <span className="shrink mx-2 text-[10px] text-gray-400 font-semibold">
                {isAr ? 'أو' : 'OR'}
              </span>
              <div className="flex-grow border-t border-gray-200" />
            </div>

            <button
              type="button"
              onClick={() => {
                setAuth((p) => ({ ...p, isLoggedIn: true, linkedViaPortal: true }));
                showToast(
                  'Signed in via SVNU Electronic Portal SSO!',
                  'تم الدخول الموحد عبر بوابة جامعة جنوب الوادي الأهلية!',
                  'gold'
                );
              }}
              className="w-full py-2 rounded-lg svnu-dark-card text-[#d6ae47] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'الدخول بحساب بوابة SVNU الموحد' : 'Continue with SVNU Portal SSO'}</span>
            </button>
          </div>
        )}

        {/* PROFILE TAB (AUTH-FR-04, 05, 07) */}
        {tab === 'profile' && (
          <div className="space-y-2.5">
            <div className={`bg-white rounded-xl border border-gray-200 p-3 shadow-sm space-y-2 ${hl('auth-profile')}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full bg-[#886717] text-white font-bold text-xs flex items-center justify-center ring-2 ring-[#d6ae47]/50">
                    {isAr ? 'ر.أ' : 'RA'}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">
                      {isAr ? auth.userNameAr : auth.userNameEn}
                    </p>
                    <p className="text-[10px] text-[#886717] font-semibold">
                      {auth.role.toUpperCase()} • {auth.svnuId}
                    </p>
                  </div>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${auth.isLoggedIn ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>
                  {auth.isLoggedIn ? (isAr ? 'نشط' : 'Active') : (isAr ? 'خارج الجلسة' : 'Signed Out')}
                </span>
              </div>

              <div className={`pt-2 border-t border-gray-100 space-y-1.5 ${hl('auth-phone-change')}`}>
                <label htmlFor="prof-phone" className="block text-[10px] font-bold text-gray-700">
                  {isAr ? 'تغيير رقم الهاتف (يتطلب OTP — AUTH-FR-07)' : 'Change Mobile (OTP Required — AUTH-FR-07)'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    id="prof-phone"
                    type="tel"
                    dir="ltr"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="flex-1 h-8 px-2 rounded-lg border border-gray-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneOtpNeeded(true);
                      showToast(
                        'AUTH-FR-07: OTP required before updating mobile number.',
                        'AUTH-FR-07: يلزم تأكيد رمز OTP قبل حفظ الرقم الجديد.',
                        'amber'
                      );
                    }}
                    className="px-2.5 rounded-lg bg-[#886717] text-white text-[10px] font-bold"
                  >
                    {isAr ? 'تحديث' : 'Update'}
                  </button>
                </div>
                {phoneOtpNeeded && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-amber-900">
                      {isAr ? 'أدخل OTP لتأكيد الرقم الجديد' : 'Confirm OTP for new mobile'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setAuth((p) => ({ ...p, phone: editPhone }));
                        setPhoneOtpNeeded(false);
                        showToast('Mobile updated after OTP verification!', 'تم تحديث الرقم بعد التحقق بـ OTP!', 'success');
                      }}
                      className="px-2 py-0.5 rounded bg-emerald-700 text-white font-bold"
                    >
                      {isAr ? 'تأكيد 4829' : 'Verify 4829'}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setAuth((p) => ({ ...p, isLoggedIn: false }));
                showToast('Session terminated safely (AUTH-FR-04).', 'تم تسجيل الخروج وإنهاء الجلسة بأمان (AUTH-FR-04).', 'dark');
              }}
              className={`w-full py-2 rounded-xl bg-white border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm ${hl('auth-logout')}`}
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'تسجيل الخروج وإنهاء الجلسة (AUTH-FR-04)' : 'Log Out & Terminate Session (AUTH-FR-04)'}</span>
            </button>
          </div>
        )}

        {/* PASSWORD RECOVERY TAB (AUTH-FR-11) */}
        {tab === 'recover' && (
          <div className={`bg-white rounded-xl border border-gray-200 p-3.5 shadow-sm space-y-2.5 ${hl('auth-recover')}`}>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-[#886717]/10 text-[#886717] flex items-center justify-center">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-xs font-bold text-gray-900">
                {isAr ? 'استعادة كلمة المرور عبر OTP (AUTH-FR-11)' : 'Password Recovery via OTP (AUTH-FR-11)'}
              </h3>
            </div>
            <p className="text-[11px] text-gray-600">
              {isAr
                ? 'أدخل رقم هاتفك المسجل لإرسال رمز استعادة مؤقت وإعادة تعيين كلمة المرور.'
                : 'Enter your registered mobile number to verify via OTP and reset your password.'}
            </p>
            <input
              id="auth-recover-phone"
              name="recoverPhone"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              defaultValue={auth.phone}
              aria-label="Registered phone"
              className="w-full h-8 px-2.5 rounded-lg border border-gray-300 text-xs"
            />
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Recovery OTP dispatched! Password reset unlocked.',
                  'تم إرسال رمز الاستعادة! يمكنك الآن تعيين كلمة مرور جديدة.',
                  'success'
                )
              }
              className="w-full py-2 rounded-lg bg-[#886717] hover:bg-[#9a7520] text-white text-xs font-bold"
            >
              {isAr ? 'إرسال رمز الاستعادة OTP' : 'Send Recovery OTP'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

