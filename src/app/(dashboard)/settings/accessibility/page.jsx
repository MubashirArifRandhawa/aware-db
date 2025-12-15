'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { Switch } from '@/components/ui/switch';
import { Type, Contrast, Focus, Space, Volume, Palette } from 'lucide-react';

export default function AccessibilityPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const { settings, updateSettings } = useAccessibility();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchAccessibilitySettings();
  }, [user, router]);

  const fetchAccessibilitySettings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/accessibility-settings', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        updateSettings(data);
      }
    } catch (error) {
      console.error('Error fetching accessibility settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateAccessibilitySetting = async (setting, value) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/accessibility-settings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ [setting]: value }),
      });
    } catch (error) {
      console.error('Error updating accessibility setting:', error);
    }
  };

  const handleTextSizeChange = (size) => {
    updateSettings({ textSize: size });
    updateAccessibilitySetting('textSize', size);
  };

  const handleToggle = (setting, value) => {
    updateSettings({ [setting]: !value });
    updateAccessibilitySetting(setting, !value);
  };

  const handleColorBlindModeChange = (mode) => {
    updateSettings({ colorBlindMode: mode });
    updateAccessibilitySetting('colorBlindMode', mode);
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen ${
        isDarkMode 
          ? 'bg-gradient-to-b from-slate-900 to-slate-800' 
          : 'bg-gradient-to-b from-gray-50 to-white'
      } flex items-center justify-center`}>
        <div className="inline-block w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Info Box */}
        <div className={`${
          isDarkMode 
            ? 'bg-blue-500/10 border-blue-500/30' 
            : 'bg-blue-50 border-blue-200'
        } border rounded-xl p-4`}>
          <p className={`${
            isDarkMode ? 'text-slate-300' : 'text-gray-700'
          } text-sm`}>
            Customize the app to meet your accessibility needs for a better experience.
          </p>
        </div>

        {/* Text Size */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-blue-600/20' : 'bg-blue-100'
            } flex items-center justify-center`}>
              <Type className={`w-5 h-5 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Text Size
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Adjust text size for better readability
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
              <button
                key={size}
                onClick={() => handleTextSizeChange(size)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  settings.textSize === size
                    ? 'bg-teal-600 text-white shadow-lg'
                    : isDarkMode
                      ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* High Contrast */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-purple-600/20' : 'bg-purple-100'
            } flex items-center justify-center`}>
              <Contrast className={`w-5 h-5 ${
                isDarkMode ? 'text-purple-400' : 'text-purple-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                High Contrast
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Increase contrast for better visibility
              </p>
            </div>
          </div>
          <Switch
            checked={settings.highContrast || false}
            onCheckedChange={() => handleToggle('highContrast', settings.highContrast)}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>

        {/* Enhanced Focus Indicators */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-orange-600/20' : 'bg-orange-100'
            } flex items-center justify-center`}>
              <Focus className={`w-5 h-5 ${
                isDarkMode ? 'text-orange-400' : 'text-orange-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Enhanced Focus Indicators
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Show prominent focus outlines
              </p>
            </div>
          </div>
          <Switch
            checked={settings.enhancedFocus || false}
            onCheckedChange={() => handleToggle('enhancedFocus', settings.enhancedFocus)}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>

        {/* Increased Text Spacing */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-green-600/20' : 'bg-green-100'
            } flex items-center justify-center`}>
              <Space className={`w-5 h-5 ${
                isDarkMode ? 'text-green-400' : 'text-green-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Increased Text Spacing
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Add more space between text
              </p>
            </div>
          </div>
          <Switch
            checked={settings.increasedSpacing || false}
            onCheckedChange={() => handleToggle('increasedSpacing', settings.increasedSpacing)}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>

        {/* Screen Reader Support */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-red-600/20' : 'bg-red-100'
            } flex items-center justify-center`}>
              <Volume className={`w-5 h-5 ${
                isDarkMode ? 'text-red-400' : 'text-red-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Screen Reader Support
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Optimize for screen readers
              </p>
            </div>
          </div>
          <Switch
            checked={settings.screenReader || false}
            onCheckedChange={() => handleToggle('screenReader', settings.screenReader)}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>

        {/* Color Blind Mode */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-yellow-600/20' : 'bg-yellow-100'
            } flex items-center justify-center`}>
              <Palette className={`w-5 h-5 ${
                isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Color Blind Mode
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Adjust colors for color blindness
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {['None', 'Protanopia', 'Deuteranopia', 'Tritanopia'].map((mode) => (
              <button
                key={mode}
                onClick={() => handleColorBlindModeChange(mode)}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  settings.colorBlindMode === mode
                    ? 'bg-teal-600 text-white shadow-lg'
                    : isDarkMode
                      ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
