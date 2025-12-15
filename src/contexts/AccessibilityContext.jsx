'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

export function AccessibilityProvider({ children }) {
  const [settings, setSettings] = useState({
    textSize: 'Medium',
    highContrast: false,
    enhancedFocus: true,
    increasedSpacing: false,
    screenReader: false,
    colorBlindMode: 'None'
  });

  useEffect(() => {
    // Load settings from localStorage on mount
    const savedSettings = localStorage.getItem('accessibilitySettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  useEffect(() => {
    // Apply settings to document
    applyAccessibilitySettings(settings);
    // Save to localStorage
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
  }, [settings]);

  const applyAccessibilitySettings = (settings) => {
    const root = document.documentElement;

    // Text Size
    root.setAttribute('data-text-size', settings.textSize.toLowerCase());
    
    // High Contrast
    root.setAttribute('data-high-contrast', settings.highContrast ? 'true' : 'false');
    
    // Enhanced Focus
    root.setAttribute('data-enhanced-focus', settings.enhancedFocus ? 'true' : 'false');
    
    // Increased Spacing
    root.setAttribute('data-increased-spacing', settings.increasedSpacing ? 'true' : 'false');
    
    // Screen Reader
    root.setAttribute('data-screen-reader', settings.screenReader ? 'true' : 'false');
    
    // Color Blind Mode
    root.setAttribute('data-color-blind-mode', settings.colorBlindMode.toLowerCase().replace(/\s/g, '-'));
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSettings }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
}
