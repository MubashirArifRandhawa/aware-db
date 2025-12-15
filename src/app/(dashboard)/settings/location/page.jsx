'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { Globe, MapPin } from 'lucide-react';

export default function LocationLanguagePage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  
  const [country, setCountry] = useState('United Kingdom');
  const [city, setCity] = useState('London');
  const [appLanguage, setAppLanguage] = useState('English');
  const [contentLanguage, setContentLanguage] = useState('English');
  const [timeZone, setTimeZone] = useState('GMT (London)');
  const [use24Hour, setUse24Hour] = useState(false);
  const [locationServices, setLocationServices] = useState(true);

  const countries = [
    { value: 'United Kingdom', label: 'United Kingdom', flag: '🇬🇧' },
    { value: 'United States', label: 'United States', flag: '🇺🇸' },
    { value: 'Pakistan', label: 'Pakistan', flag: '🇵🇰' },
    { value: 'India', label: 'India', flag: '🇮🇳' },
    { value: 'Canada', label: 'Canada', flag: '🇨🇦' },
    { value: 'Australia', label: 'Australia', flag: '🇦🇺' },
  ];

  const cities = {
    'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Edinburgh'],
    'United States': ['New York', 'Los Angeles', 'Chicago', 'Houston'],
    'Pakistan': ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'],
    'India': ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'],
    'Canada': ['Toronto', 'Vancouver', 'Montreal', 'Calgary'],
    'Australia': ['Sydney', 'Melbourne', 'Brisbane', 'Perth'],
  };

  const languages = [
    { value: 'English', label: 'English', flag: '🇬🇧' },
    { value: 'Urdu', label: 'Urdu', flag: '🇵🇰' },
    { value: 'Hindi', label: 'Hindi', flag: '🇮🇳' },
    { value: 'Spanish', label: 'Spanish', flag: '🇪🇸' },
    { value: 'French', label: 'French', flag: '🇫🇷' },
  ];

  const timeZones = [
    'GMT (London)',
    'EST (New York)',
    'PST (Los Angeles)',
    'PKT (Pakistan)',
    'IST (India)',
    'AEST (Sydney)',
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchLocationSettings();
  }, [user, router]);

  const fetchLocationSettings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/location-settings', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setCountry(data.country || 'United Kingdom');
        setCity(data.city || 'London');
        setAppLanguage(data.appLanguage || 'English');
        setContentLanguage(data.contentLanguage || 'English');
        setTimeZone(data.timeZone || 'GMT (London)');
        setUse24Hour(data.use24Hour === true);
        setLocationServices(data.locationServices !== false);
      }
    } catch (error) {
      console.error('Error fetching location settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateLocationSetting = async (setting, value) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/location-settings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ [setting]: value }),
      });
    } catch (error) {
      console.error('Error updating location setting:', error);
    }
  };

  const handleCountryChange = (e) => {
    const newCountry = e.target.value;
    setCountry(newCountry);
    const newCity = cities[newCountry]?.[0] || '';
    setCity(newCity);
    updateLocationSetting('country', newCountry);
    updateLocationSetting('city', newCity);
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
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Location Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <MapPin className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Location
            </h3>
          </div>

          <div className="space-y-3">
            {/* Country */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
              <label className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm font-medium mb-2 block`}>
                Country
              </label>
              <select
                value={country}
                onChange={handleCountryChange}
                className={`w-full px-4 py-3 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } border rounded-xl`}
              >
                {countries.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.flag} {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
              <label className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm font-medium mb-2 block`}>
                City
              </label>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  updateLocationSetting('city', e.target.value);
                }}
                className={`w-full px-4 py-3 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } border rounded-xl`}
              >
                {(cities[country] || []).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Language Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Globe className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Language
            </h3>
          </div>

          <div className="space-y-3">
            {/* App Language */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
              <label className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm font-medium mb-2 block`}>
                App Language
              </label>
              <select
                value={appLanguage}
                onChange={(e) => {
                  setAppLanguage(e.target.value);
                  updateLocationSetting('appLanguage', e.target.value);
                }}
                className={`w-full px-4 py-3 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } border rounded-xl`}
              >
                {languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Content Language */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
              <label className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm font-medium mb-2 block`}>
                Content Language
              </label>
              <select
                value={contentLanguage}
                onChange={(e) => {
                  setContentLanguage(e.target.value);
                  updateLocationSetting('contentLanguage', e.target.value);
                }}
                className={`w-full px-4 py-3 ${
                  isDarkMode 
                    ? 'bg-slate-700/50 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } border rounded-xl`}
              >
                {languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.flag} {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Time Zone */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
          <label className={`${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          } text-sm font-medium mb-2 block`}>
            Time Zone
          </label>
          <select
            value={timeZone}
            onChange={(e) => {
              setTimeZone(e.target.value);
              updateLocationSetting('timeZone', e.target.value);
            }}
            className={`w-full px-4 py-3 ${
              isDarkMode 
                ? 'bg-slate-700/50 border-slate-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } border rounded-xl`}
          >
            {timeZones.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>

        {/* Location Services Toggle */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div>
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Location Services
            </h3>
            <p className={`${
              isDarkMode ? 'text-slate-400' : 'text-gray-600'
            } text-sm`}>
              Show local threats & events
            </p>
          </div>
          <Switch
            checked={locationServices}
            onCheckedChange={(checked) => {
              setLocationServices(checked);
              updateLocationSetting('locationServices', checked);
            }}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>

        {/* 24-Hour Format Toggle */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
          <div>
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              24-Hour Format
            </h3>
            <p className={`${
              isDarkMode ? 'text-slate-400' : 'text-gray-600'
            } text-sm`}>
              Use 24-hour time format
            </p>
          </div>
          <Switch
            checked={use24Hour}
            onCheckedChange={(checked) => {
              setUse24Hour(checked);
              updateLocationSetting('use24Hour', checked);
            }}
            className="data-[state=checked]:bg-teal-600"
          />
        </div>
      </div>
    </>
  );
}
