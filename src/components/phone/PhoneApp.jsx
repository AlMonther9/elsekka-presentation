import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import SvnuPortalScreen from './SvnuPortalScreen.jsx';
import ArchitectureScreen from './ArchitectureScreen.jsx';
import AuthScreen from './AuthScreen.jsx';
import DriverVerifyScreen from './DriverVerifyScreen.jsx';
import PassengerPrivateScreen from './PassengerPrivateScreen.jsx';
import PassengerPublicScreen from './PassengerPublicScreen.jsx';
import PublicDriverScreen from './PublicDriverScreen.jsx';
import PrivateDriverScreen from './PrivateDriverScreen.jsx';
import NfrLabScreen from './NfrLabScreen.jsx';

export default function PhoneApp() {
  const { phoneScreen } = useApp();

  switch (phoneScreen) {
    case 'portal':
      return <SvnuPortalScreen />;
    case 'architecture':
      return <ArchitectureScreen />;
    case 'auth':
      return <AuthScreen />;
    case 'driver-verify':
      return <DriverVerifyScreen />;
    case 'pass-private':
      return <PassengerPrivateScreen />;
    case 'pass-public':
      return <PassengerPublicScreen />;
    case 'pub-driver':
      return <PublicDriverScreen />;
    case 'priv-driver':
      return <PrivateDriverScreen />;
    case 'nfr-lab':
      return <NfrLabScreen />;
    default:
      return <SvnuPortalScreen />;
  }
}

