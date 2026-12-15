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

const INITIAL_USER = {
  nameEn: 'Rehab Ahmed',
  nameAr: 'رحاب أحمد',
  phone: '0109 842 1190',
};

const INITIAL_DRIVER_ACCOUNT = {
  nameEn: 'Capt. Ahmed Mahmoud',
  nameAr: 'الكابتن أحمد محمود',
  vehicleModelEn: 'Hyundai Elantra 2022',
  vehicleModelAr: 'هيونداي إلنترا 2022',
  plate: 'ص أ ق 5514',
  status: 'approved', // pending | approved
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [slideIndex, setSlideIndex] = useState(0);
  const [freePlay, setFreePlay] = useState(false);
  const [phoneScreen, setPhoneScreen] = useState('portal');
  const [toast, setToast] = useState(null);

  const [user] = useState(INITIAL_USER);
  const [driverAccount, setDriverAccount] = useState(INITIAL_DRIVER_ACCOUNT);

  // Live shared Public Microbus state
  const [publicRequests, setPublicRequests] = useState(INITIAL_PUBLIC_REQUESTS);
  const [myPublicReqId, setMyPublicReqId] = useState(null);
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

  // Live shared Private Car state
  const [privateRequests, setPrivateRequests] = useState(INITIAL_PRIVATE_REQUESTS);
  const [myPrivateReqId, setMyPrivateReqId] = useState('priv-req-101');

  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const current = SLIDE_META[slideIndex];
    document.title =
      lang === 'ar'
        ? `${current.titleAr} | على السكة — Al-Sekka`
        : `${current.titleEn} | على السكة — Al-Sekka`;
  }, [lang, slideIndex]);

  useEffect(() => {
    if (!freePlay) {
      setPhoneScreen(SLIDE_META[slideIndex]?.phoneScreen || 'portal');
    }
  }, [slideIndex, freePlay]);

  const showToast = useCallback((msgEn, msgAr, tone = 'gold') => {
    setToast({ msgEn, msgAr, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Live Crowd / Demand Map per Qena Stop
  const demandByStop = useMemo(() => {
    const map = {};
    QENA_STOPS.forEach((s) => {
      map[s.id] = {
        stopId: s.id,
        seats: 0,
        activeDriversCount: 0,
        level: 'none',
        needsVehicles: false,
      };
    });

    publicRequests.forEach((req) => {
      if (req.status === 'active' && map[req.pickupId]) {
        map[req.pickupId].seats += req.seats;
      }
    });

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
      entry.needsVehicles = entry.seats >= 6 && entry.activeDriversCount < 1;
    });

    return map;
  }, [publicRequests, publicDrivers, myPublicDriver]);

  // Student taps "Need a Ride"
  const createPublicRequest = useCallback(
    (pickupId, destinationId, seats) => {
      if (pickupId === destinationId) {
        showToast(
          'Please pick two different stops in Qena!',
          'من فضلك اختر محطة انطلاق مختلفة عن الوجهة!',
          'amber'
        );
        return null;
      }
      const id = `pub-user-${Date.now()}`;
      setPublicRequests((prev) => [
        {
          id,
          passengerNameEn: user.nameEn,
          passengerNameAr: user.nameAr,
          pickupId,
          destinationId,
          seats: Number(seats),
          status: 'active',
          createdAt: 'Now',
          isUser: true,
        },
        ...prev,
      ]);
      setMyPublicReqId(id);
      const stop = getStopById(pickupId);
      showToast(
        `Nearby drivers now see ${seats} riders waiting at ${stop.shortEn}!`,
        `السائقون القريبون يرون الآن ${seats} طلاب ينتظرون في ${stop.shortAr}!`,
        'success'
      );
      return id;
    },
    [user, showToast]
  );

  // Student taps "تمام" (I'm On Board!)
  const completePublicRequest = useCallback(
    (reqId) => {
      setPublicRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status: 'completed' } : r))
      );
      if (reqId === myPublicReqId) setMyPublicReqId(null);
      showToast(
        'Great — have a safe ride! Waiting count updated live for other drivers.',
        'تمام — رحلة سعيدة! تم تحديث عدد المنتظرين فوراً لباقي السائقين.',
        'success'
      );
    },
    [myPublicReqId, showToast]
  );

  const cancelPublicRequest = useCallback(
    (reqId) => {
      setPublicRequests((prev) =>
        prev.map((r) => (r.id === reqId ? { ...r, status: 'cancelled' } : r))
      );
      if (reqId === myPublicReqId) setMyPublicReqId(null);
      showToast('Ride request cancelled.', 'تم إلغاء طلب الميكروباص.', 'amber');
    },
    [myPublicReqId, showToast]
  );

  // Student requests a Private Car
  const createPrivateRequest = useCallback(
    (pickupId, destinationId, proposedFare) => {
      if (pickupId === destinationId) {
        showToast(
          'Pick a different destination stop!',
          'اختر وجهة مختلفة عن مكانك الحالي!',
          'amber'
        );
        return;
      }
      const fare = Math.max(15, Number(proposedFare) || 30);
      const id = `priv-user-${Date.now()}`;
      setPrivateRequests((prev) => [
        {
          id,
          passengerNameEn: user.nameEn,
          passengerNameAr: user.nameAr,
          passengerPhone: user.phone,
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
              vehicleEn: 'Hyundai Elantra • Silver',
              vehicleAr: 'هيونداي إلنترا • فضي',
              plate: 'ص أ ق 5514',
              phone: '0112 409 7731',
              etaMin: 3,
              fare,
              isCounter: false,
              status: 'pending',
            },
            {
              id: `co-b-${Date.now()}`,
              driverId: 'drv-priv-2',
              driverNameEn: 'Capt. Youssef Nabil',
              driverNameAr: 'الكابتن يوسف نبيل',
              vehicleEn: 'Nissan Sunny • White',
              vehicleAr: 'نيسان صني • أبيض',
              plate: 'ص أ ق 3180',
              phone: '0106 318 4420',
              etaMin: 2,
              fare: fare + 5,
              isCounter: true,
              status: 'pending',
            },
          ],
        },
        ...prev,
      ]);
      setMyPrivateReqId(id);
      showToast(
        `Sent your ${fare} EGP offer — 2 nearby drivers replied!`,
        `تم إرسال عرضك (${fare} ج.م) — وصل رد من سائقين قريبين!`,
        'success'
      );
    },
    [user, showToast]
  );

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
        'Driver is on the way! Price is locked and you can call them now.',
        'السائق في طريقه إليك! تم تثبيت السعر ويمكنك الاتصال به الآن.',
        'success'
      );
    },
    [showToast]
  );

  const declineDriverOffer = useCallback(
    (reqId, offerId) => {
      setPrivateRequests((prev) =>
        prev.map((req) =>
          req.id !== reqId
            ? req
            : {
                ...req,
                counteroffers: req.counteroffers.map((o) =>
                  o.id === offerId ? { ...o, status: 'rejected' } : o
                ),
              }
        )
      );
      showToast('Offer skipped.', 'تم تخطي هذا العرض.', 'amber');
    },
    [showToast]
  );

  const driverAcceptPrivateRequest = useCallback(
    (reqId) => {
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
        'Ride accepted! Head to the student pickup spot.',
        'تم قبول المشوار! يمكنك التوجه لمكان الطالب الآن.',
        'success'
      );
    },
    [driverAccount, showToast]
  );

  const driverSendCounteroffer = useCallback(
    (reqId, counterFare) => {
      const fare = Math.max(15, Number(counterFare) || 40);
      setPrivateRequests((prev) =>
        prev.map((r) =>
          r.id !== reqId
            ? r
            : {
                ...r,
                status: 'counteroffer',
                counteroffers: [
                  {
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
                  },
                  ...r.counteroffers,
                ],
              }
        )
      );
      showToast(
        `Suggested ${fare} EGP — waiting for the student to reply.`,
        `تم اقتراح ${fare} ج.م — بانتظار موافقة الطالب.`,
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
      if (nextStatus === 'started') {
        showToast('Trip started — drive safely!', 'بدأت الرحلة — طريق السلامة!', 'success');
      } else if (nextStatus === 'completed') {
        showToast('Trip finished! Great job.', 'وصلتم بالسلامة! انتهت الرحلة.', 'success');
      } else if (nextStatus === 'cancelled') {
        showToast('Ride cancelled.', 'تم إلغاء الطلب.', 'amber');
      }
    },
    [showToast]
  );

  const resetAllDemo = useCallback(() => {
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
    showToast('Demo restarted!', 'تمت إعادة تشغيل التجربة من البداية!', 'dark');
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
    toast,
    showToast,
    networkState: 'online',
    user,
    driverAccount,
    setDriverAccount,
    publicRequests,
    myPublicReqId,
    createPublicRequest,
    completePublicRequest,
    cancelPublicRequest,
    publicDrivers,
    myPublicDriver,
    setMyPublicDriver,
    demandByStop,
    privateRequests,
    myPrivateReqId,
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
