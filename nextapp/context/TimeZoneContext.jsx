// context/TimezoneContext.jsx
'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const TimezoneContext = createContext();

export function TimezoneProvider({ children }) {
  const [timezone, setTimezone] = useState('Asia/Tehran');
  const [refreshTrigger, setRefreshTrigger] = useState(0); // ← اضافه کن

  useEffect(() => {
    const stored = localStorage.getItem('timezone');
    if (stored) setTimezone(stored);
  }, []);

  const updateTimezone = (newTimezone) => {
    localStorage.setItem('timezone', newTimezone);
    setTimezone(newTimezone);
    setRefreshTrigger(prev => prev + 1); 
    window.dispatchEvent(new CustomEvent('timezoneChanged', { detail: newTimezone }));
  };

  return (
    <TimezoneContext.Provider value={{ timezone, updateTimezone, refreshTrigger }}>
      {children}
    </TimezoneContext.Provider>
  );
}

export const useTimezone = () => {
  const context = useContext(TimezoneContext);
  if (!context) throw new Error('useTimezone must be used within TimezoneProvider');
  return context;
};