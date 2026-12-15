import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  INITIAL_PUBLIC_REQUESTS,
  INITIAL_PUBLIC_DRIVERS,
  INITIAL_PRIVATE_REQUESTS,
  getStopById,
  getDemandLevel,
  QENA_STOPS,
} from '../data/qenaLocations.js';
import { SLIDE_META } from '../data/i18n.js';

const AppContext = createContext(null);

const INITIAL_AUTH = {
  isLoggedIn: true,
  role: 'passenger', // passenger | driver
  userNameEn: 'Rehab Ahmed (SVNU CS)',
  userNameAr: 'رحاب أحمد (حاسبات الأهلية)',
  phone: '01098421190',
  svnuId: 'SVNU-2026-0412',
  linkedViaPortal: true,
};

const INITIAL_DRIVER_ACCOUNT = {
  nameEn: 'Capt. Ahmed Mahmoud',
  nameAr: 'الكابتن أحمد محمود',
  age: 26,
  vehicleType: 'private', // private | microbus
  vehicleModelEn: 'Hyundai Elantra 2022',
  vehicleModelAr: 'هيونداي إلنترا 2022',
  plate: 'ص أ ق 5514',
  licenseNo: 'QNA-DRV-88421',
  status: 'pending', // pending | approved | suspended
  pendingEditReview: false,
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState('en'); // 'en' | 'ar'
  const [slideIndex, setSlideIndex] = useState(0);
  const [freePlay, setFreePlay] = useState(false);
  const [phoneScreen, setPhoneScreen] = useState('portal');
  const [activeReqId, setActiveReqId] = useState(null);
  const [activeTraceTarget, setActiveTraceTarget] = useState(null);

  // Toast / live notifications
  const [toast, setToast] = useState(null);

  // Network drop recovery simulation (PASS-NFR-06, PUB-NFR-05)
  const [networkState, setNetworkState] = useState('online'); // online | offline | recovered

  // Auth & Profile state
  const [auth, setAuth] = useState(INITIAL_AUTH);
  const [otpState, setOtpState] = useState({
    code: '4829',
    attemptsLeft: 3,
    locked: false,
    secondsLeft: 60,
    verified: false,
  });

  // Driver Verification & Admin Approval state (AUTH-FR-06, 08..10, 12)
  const [driverAccount, setDriverAccount] = useState(INITIAL_DRIVER_ACCOUNT);

  // Public Ride Requests (shared between Passenger Public & Public Driver Heat Map!)
  const [publicRequests, setPublicRequests] = useState(INITIAL_PUBLIC_REQUESTS);
  const [myPublicReqId, setMyPublicReqId] = useState(null);

  // Public Drivers & Current Public Driver Route/GPS/Capacity
  const [publicDrivers, setPublicDrivers] = useState(INITIAL_PUBLIC_DRIVERS);
  const [myPublicDriver, setMyPublicDriver] = useState({
    gpsEnabled: true,
    currentStopId: 'svu',
    routeFrom: 'svu',
    routeTo: 'station',
    routePublished: true,
    routePreviewing: false,
    passengersOnboard: 10,
    maxCapacity: 14,
  });

  // Private Ride Requests (shared between Passenger Private & Private Driver Dashboard!)
  const [privateRequests, setPrivateRequests] = useState(INITIAL_PRIVATE_REQUESTS);
  const [myPrivateReqId, setMyPrivateReqId] = useState('priv-req-101');

  const isAr = lang === 'ar';

  // Sync HTML lang/dir and document title for accessibility (WCAG 3.1.1 & 2.4.2)
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const currentSlide = SLIDE_META[slideIndex];
    document.title =
      lang === 'ar'
        ? `${currentSlide.titleAr} | على السكة — Al-Sekka (SVNU)`
        : `${currentSlide.titleEn} | على السكة — Al-Sekka (SVNU)`;
  }, [lang, slideIndex]);

  // Sync phone screen with active slide unless Free-Play mode is enabled
  useEffect(() => {
    if (!freePlay) {
      const targetScreen = SLIDE_META[slideIndex]?.phoneScreen || 'portal';
      setPhoneScreen(targetScreen === 'freeplay' ? 'portal' : targetScreen);
    }
  }, [slideIndex, freePlay]);

  const showToast = useCallback((msgEn, msgAr, tone = 'gold') => {
    setToast({ msgEn, msgAr, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  // Trigger Requirement Traceability highlight inside the phone
  const traceRequirement = useCallback(
    (req) => {
      if (!req) return;
      setActiveReqId(req.id);
      setActiveTraceTarget(req.target || null);
      showToast(
        `Tracing ${req.id}: ${req.titleEn}`,
        `تتبع ${req.id}: ${req.titleAr}`,
        req.type === 'NFR' ? 'dark' : req.type === 'DR' ? 'amber' : 'gold'
      );
      setTimeout(() => {
        setActiveTraceTarget((prev) => (prev === req.target ? null : prev));
      }, 3200);
    },
    [showToast]
  );

  // Derived Demand Map per Qena Stop (PUB-FR-07, PUB-DR-03, PUB-DR-04, PUB-DR-05, PUB-DR-06)
  const demandByStop = useMemo(() => {
    const map = {};
    QENA_STOPS.forEach((s) => {
      map[s.id] = {
        stopId: s.id,
        seats: 0,
        activeRequestsCount: 0,
        activeDriversCount: 0,
        level: 'none',
        needsVehicles: false,
      };
    });

    // Strictly count ACTIVE requests only; exclude cancelled, completed, expired (PUB-DR-04)
    // Count by number of PASSENGERS (seats), NOT number of requests (PUB-FR-07)
    publicRequests.forEach((req) => {
      if (req.status === 'active' && map[req.pickupId]) {
        map[req.pickupId].seats += req.seats;
        map[req.pickupId].activeRequestsCount += 1;
      }
    });

    // Count active public drivers with GPS enabled (PUB-DR-07)
    publicDrivers.forEach((drv) => {
      if (drv.gpsEnabled) {
        if (map[drv.stopId]) map[drv.stopId].activeDriversCount += 1;
        if (drv.routeTo && map[drv.routeTo] && drv.routeTo !== drv.stopId) {
          map[drv.routeTo].activeDriversCount += 0.5;
        }
      }
    });
    if (myPublicDriver.gpsEnabled && map[myPublicDriver.currentStopId]) {
      map[myPublicDriver.currentStopId].activeDriversCount += 1;
    }

    Object.values(map).forEach((entry) => {
      entry.level = getDemandLevel(entry.seats);
      // Area needs additional vehicles if demand >= 6 seats and fewer than 1 full vehicle serving it (PUB-FR-13, PUB-DR-06)
      entry.needsVehicles = entry.seats >= 6 && entry.activeDriversCount < 1;
    });

    return map;
  }, [publicRequests, publicDrivers, myPublicDriver]);

  // Passenger Public Action: Create "Need a Ride" request (PASS-FR-07, PASS-FR-08)
  const createPublicRequest = useCallback(
    (pickupId, destinationId, seats) => {
      if (pickupId === destinationId) {
        showToast(
          'PASS-DR-01: Pickup and destination must be different!',
          'PASS-DR-01: يجب اختلاف نقطة الانطلاق عن الوجهة!',
          'error'
        );
        return null;
      }
      const id = `pub-user-${Date.now()}`;
      const newReq = {
        id,
        passengerNameEn: auth.userNameEn,
        passengerNameAr: auth.userNameAr,
        pickupId,
        destinationId,
        seats: Number(seats),
        status: 'active',
        createdAt: 'Now',
        isUser: true,
      };
      setPublicRequests((prev) => [newReq, ...prev]);
      setMyPublicReqId(id);
      const stop = getStopById(pickupId);
      showToast(
        `Need a Ride sent (${seats} seats at ${stop.shortEn}) — Heat Map updated live!`,
        `تم إرسال الطلب (${seats} مقاعد في ${stop.shortAr}) — تم تحديث الخريطة الحرارية!`,
        'success'
      );
      return id;
    },
    [auth, showToast]
  );

  // Confirm Boarding ("تمام") — decrements Heat Map live (PUB-FR-08, PUB-DR-04)
  const completePublicRequest = useCallback(
    (reqId) => {
      setPublicRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status: 'completed' } : r))
      );
      if (reqId === myPublicReqId) setMyPublicReqId(null);
      showToast(
        'Boarded ("تمام") confirmed! Demand removed from Heat Map live.',
        'تم تأكيد الركوب («تمام»)! انخفض عدد الركاب على الخريطة الحرارية لحظياً.',
        'success'
      );
    },
    [myPublicReqId, showToast]
  );

  // Cancel Public Request (PASS-FR-13, PUB-DR-04)
  const cancelPublicRequest = useCallback(
    (reqId) => {
      setPublicRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status: 'cancelled' } : r))
      );
      if (reqId === myPublicReqId) setMyPublicReqId(null);
      showToast(
        'Public request cancelled — excluded from active Heat Map (PUB-DR-04).',
        'تم إلغاء الطلب العام واستبعاده من الخريطة الحرارية (PUB-DR-04).',
        'amber'
      );
    },
    [myPublicReqId, showToast]
  );

  // Passenger Private Action: Create private fare proposal (PASS-FR-04, PASS-DR-01)
  const createPrivateRequest = useCallback(
    (pickupId, destinationId, proposedFare) => {
      if (pickupId === destinationId) {
        showToast(
          'PASS-DR-01: Select distinct pickup & destination stops.',
          'PASS-DR-01: اختر نقطة انطلاق ووجهة مختلفتين.',
          'error'
        );
        return;
      }
      const fare = Math.max(15, Number(proposedFare) || 30);
      const id = `priv-user-${Date.now()}`;
      const newReq = {
        id,
        passengerNameEn: auth.userNameEn,
        passengerNameAr: auth.userNameAr,
        passengerPhone: auth.phone,
        pickupId,
        destinationId,
        proposedFare: fare,
        agreedFare: null,
        scheduledTime: 'Now',
        status: 'open',
        assignedDriverId: null,
        driverNameEn: null,
        driverNameAr: null,
        driverVehicleEn: null,
        driverVehicleAr: null,
        driverPlate: null,
        driverPhone: null,
        counteroffers: [
          {
            id: `co-a-${Date.now()}`,
            driverId: 'drv-priv-1',
            driverNameEn: 'Capt. Omar Farouk',
            driverNameAr: 'الكابتن عمر فاروق',
            vehicleEn: 'Hyundai Elantra 2022 • Silver',
            vehicleAr: 'هيونداي إلنترا 2022 • فضي',
            plate: 'ص أ ق 5514',
            phone: '0112 409 7731',
            etaMin: 3,
            fare: fare,
            isCounter: false,
            status: 'pending',
          },
          {
            id: `co-b-${Date.now()}`,
            driverId: 'drv-priv-2',
            driverNameEn: 'Capt. Youssef Nabil',
            driverNameAr: 'الكابتن يوسف نبيل',
            vehicleEn: 'Nissan Sunny 2023 • White',
            vehicleAr: 'نيسان صني 2023 • أبيض',
            plate: 'ص أ ق 3180',
            phone: '0106 318 4420',
            etaMin: 2,
            fare: fare + 5,
            isCounter: true,
            status: 'pending',
          },
        ],
      };
      setPrivateRequests((prev) => [newReq, ...prev]);
      setMyPrivateReqId(id);
      showToast(
        `Private request published at ${fare} EGP — 2 approved drivers responded (< 2s)!`,
        `تم نشر طلب الملاكي بسعر ${fare} ج.م — وصل عرضان من سائقين معتمدين!`,
        'success'
      );
    },
    [auth, showToast]
  );

  // Passenger accepts an offer or counteroffer (PASS-FR-05, 06, DR-04, 05, 06)
  const acceptDriverOffer = useCallback(
    (reqId, offerId) => {
      setPrivateRequests((prev) =>
        prev.map((req) => {
          if (req.id !== reqId) return req;
          const offer = req.counteroffers.find((o) => o.id === offerId);
          if (!offer) return req;
          return {
            ...req,
            status: 'confirmed',
            agreedFare: offer.fare,
            assignedDriverId: offer.driverId,
            driverNameEn: offer.driverNameEn,
            driverNameAr: offer.driverNameAr,
            driverVehicleEn: offer.vehicleEn,
            driverVehicleAr: offer.vehicleAr,
            driverPlate: offer.plate,
            driverPhone: offer.phone,
            counteroffers: req.counteroffers.map((o) => ({
              ...o,
              status: o.id === offerId ? 'accepted' : 'rejected',
            })),
          };
        })
      );
      showToast(
        'Ride confirmed! Fare locked, single driver assigned & call unlocked.',
        'تم تأكيد الرحلة! تثبيت السعر، تعيين سائق واحد، وتفعيل الاتصال.',
        'success'
      );
    },
    [showToast]
  );

  // Passenger declines a specific offer
  const declineDriverOffer = useCallback(
    (reqId, offerId) => {
      setPrivateRequests((prev) =>
        prev.map((req) => {
          if (req.id !== reqId) return req;
          return {
            ...req,
            counteroffers: req.counteroffers.map((o) =>
              o.id === offerId ? { ...o, status: 'rejected' } : o
            ),
          };
        })
      );
      showToast('Offer declined.', 'تم رفض العرض.', 'amber');
    },
    [showToast]
  );

  // Private Driver actions (PRIV-FR-04, 07, 10, PRIV-DR-04)
  const driverAcceptPrivateRequest = useCallback(
    (reqId) => {
      const target = privateRequests.find((r) => r.id === reqId);
      if (!target) return;
      if (target.status === 'cancelled' || target.status === 'assigned_other' || target.status === 'confirmed') {
        showToast(
          'PRIV-FR-10 Blocked: Request is already assigned or cancelled!',
          'حظر PRIV-FR-10: لا يمكن قبول طلب محجوز لسائق آخر أو ملغي!',
          'error'
        );
        return;
      }
      setPrivateRequests((prev) =>
        prev.map((r) =>
          r.id === reqId
            ? {
                ...r,
                status: 'confirmed',
                agreedFare: r.proposedFare,
                assignedDriverId: 'me-driver',
                driverNameEn: driverAccount.nameEn,
                driverNameAr: driverAccount.nameAr,
                driverVehicleEn: driverAccount.vehicleModelEn,
                driverVehicleAr: driverAccount.vehicleModelAr,
                driverPlate: driverAccount.plate,
                driverPhone: '0112 409 7731',
              }
            : r
        )
      );
      showToast(
        'Private ride accepted & locked exclusively to you (PRIV-DR-04).',
        'تم قبول الرحلة الخاصة وحجزها حصرياً لك (PRIV-DR-04).',
        'success'
      );
    },
    [privateRequests, driverAccount, showToast]
  );

  const driverSendCounteroffer = useCallback(
    (reqId, counterFare) => {
      const fare = Math.max(15, Number(counterFare) || 40);
      setPrivateRequests((prev) =>
        prev.map((r) => {
          if (r.id !== reqId) return r;
          const newOffer = {
            id: `co-me-${Date.now()}`,
            driverId: 'me-driver',
            driverNameEn: driverAccount.nameEn,
            driverNameAr: driverAccount.nameAr,
            vehicleEn: driverAccount.vehicleModelEn,
            vehicleAr: driverAccount.vehicleModelAr,
            plate: driverAccount.plate,
            phone: '0112 409 7731',
            etaMin: 3,
            fare,
            isCounter: true,
            status: 'pending',
          };
          return {
            ...r,
            status: 'counteroffer',
            counteroffers: [newOffer, ...r.counteroffers],
          };
        })
      );
      showToast(
        `Counteroffer (${fare} EGP) sent — awaiting passenger approval (PASS-DR-05).`,
        `تم إرسال عرض مقابل (${fare} ج.م) — بانتظار موافقة الراكب (PASS-DR-05).`,
        'gold'
      );
    },
    [driverAccount, showToast]
  );

  const updatePrivateRideStatus = useCallback(
    (reqId, nextStatus) => {
      setPrivateRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status: nextStatus } : r))
      );
      const labels = {
        started: ['Trip marked as STARTED (PRIV-FR-07).', 'تم بدء الرحلة بنجاح (PRIV-FR-07).'],
        completed: ['Trip COMPLETED! Records saved (PRIV-DR-07).', 'اكتملت الرحلة! تم حفظ السجل (PRIV-DR-07).'],
        cancelled: ['Ride cancelled per cancellation rules (PASS-FR-13).', 'تم إلغاء الرحلة وفق قواعد الإلغاء (PASS-FR-13).'],
      };
      const msg = labels[nextStatus] || ['Status updated.', 'تم تحديث الحالة.'];
      showToast(msg[0], msg[1], nextStatus === 'cancelled' ? 'amber' : 'success');
    },
    [showToast]
  );

  // Network drop recovery simulation (PASS-NFR-06, PUB-NFR-05)
  const simulateNetworkDrop = useCallback(() => {
    setNetworkState('offline');
    setTimeout(() => {
      setNetworkState('recovered');
      setTimeout(() => setNetworkState('online'), 2800);
    }, 2600);
  }, []);

  const resetAllDemo = useCallback(() => {
    setAuth(INITIAL_AUTH);
    setOtpState({ code: '4829', attemptsLeft: 3, locked: false, secondsLeft: 60, verified: false });
    setDriverAccount(INITIAL_DRIVER_ACCOUNT);
    setPublicRequests(INITIAL_PUBLIC_REQUESTS);
    setMyPublicReqId(null);
    setPublicDrivers(INITIAL_PUBLIC_DRIVERS);
    setMyPublicDriver({
      gpsEnabled: true,
      currentStopId: 'svu',
      routeFrom: 'svu',
      routeTo: 'station',
      routePublished: true,
      routePreviewing: false,
      passengersOnboard: 10,
      maxCapacity: 14,
    });
    setPrivateRequests(INITIAL_PRIVATE_REQUESTS);
    setMyPrivateReqId('priv-req-101');
    setNetworkState('online');
    setActiveReqId(null);
    setActiveTraceTarget(null);
    showToast('Live MVP demo state reset.', 'تمت إعادة ضبط حالة النموذج التفاعلي.', 'dark');
  }, [showToast]);

  const value = {
    lang,
    setLang,
    isAr,
    toggleLang: () => setLang((l) => (l === 'en' ? 'ar' : 'en')),
    slideIndex,
    setSlideIndex,
    nextSlide: () => setSlideIndex((i) => Math.min(SLIDE_META.length - 1, i + 1)),
    prevSlide: () => setSlideIndex((i) => Math.max(0, i - 1)),
    freePlay,
    setFreePlay,
    phoneScreen,
    setPhoneScreen,
    activeReqId,
    setActiveReqId,
    activeTraceTarget,
    traceRequirement,
    toast,
    showToast,
    networkState,
    simulateNetworkDrop,
    auth,
    setAuth,
    otpState,
    setOtpState,
    driverAccount,
    setDriverAccount,
    publicRequests,
    setPublicRequests,
    myPublicReqId,
    setMyPublicReqId,
    createPublicRequest,
    completePublicRequest,
    cancelPublicRequest,
    publicDrivers,
    setPublicDrivers,
    myPublicDriver,
    setMyPublicDriver,
    demandByStop,
    privateRequests,
    setPrivateRequests,
    myPrivateReqId,
    setMyPrivateReqId,
    createPrivateRequest,
    acceptDriverOffer,
    declineDriverOffer,
    driverAcceptPrivateRequest,
    driverSendCounteroffer,
    updatePrivateRideStatus,
    resetAllDemo,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

