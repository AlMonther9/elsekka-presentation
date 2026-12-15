import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import SvnuPortalScreen from './SvnuPortalScreen.jsx';
import CompareScreen from './CompareScreen.jsx';
import ModePickerScreen from './ModePickerScreen.jsx';
import PassengerPrivateScreen from './PassengerPrivateScreen.jsx';
import PassengerPublicScreen from './PassengerPublicScreen.jsx';
import PublicDriverScreen from './PublicDriverScreen.jsx';
import PrivateDriverScreen from './PrivateDriverScreen.jsx';
import TrustSafetyScreen from './TrustSafetyScreen.jsx';

export default function PhoneApp() {
  const { phoneScreen } = useApp();

  switch (phoneScreen) {
    case 'portal':
      return <SvnuPortalScreen />;
    case 'compare':
      return <CompareScreen />;
    case 'mode-picker':
      return <ModePickerScreen />;
    case 'pass-private':
      return <PassengerPrivateScreen />;
    case 'pass-public':
      return <PassengerPublicScreen />;
    case 'pub-driver':
      return <PublicDriverScreen />;
    case 'priv-driver':
      return <PrivateDriverScreen />;
    case 'trust':
      return <TrustSafetyScreen />;
    default:
      return <SvnuPortalScreen />;
  }
}
