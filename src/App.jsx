import React from 'react';
import { AppProvider } from './context/AppContext.jsx';
import PresentationShell from './components/slides/PresentationShell.jsx';

export default function App() {
  return (
    <AppProvider>
      <PresentationShell />
    </AppProvider>
  );
}

