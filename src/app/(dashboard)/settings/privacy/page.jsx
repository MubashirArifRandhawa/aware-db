'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { Eye, MessageSquare, Mail, Activity, BarChart3 } from 'lucide-react';

export default function PrivacySettingsPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [profileVisibility, setProfileVisibility] = useState('Public');
  const [showPostsTo, setShowPostsTo] = useState('Everyone');
  const [whoCanContact, setWhoCanContact] = useState('Everyone');
  const [showActivityStatus, setShowActivityStatus] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchPrivacySettings();
  }, [user, router]);

  const fetchPrivacySettings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/privacy', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setProfileVisibility(data.profileVisibility || 'Public');
        setShowPostsTo(data.showPostsTo || 'Everyone');
        setWhoCanContact(data.whoCanContact || 'Everyone');
        setShowActivityStatus(data.showActivityStatus !== false);
        setDataSharing(data.dataSharing || false);
      }
    } catch (error) {
      console.error('Error fetching privacy settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePrivacySetting = async (setting, value) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/privacy', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ [setting]: value }),
      });
    } catch (error) {
      console.error('Error updating privacy setting:', error);
    }
  };

  const handleProfileVisibilityChange = (value) => {
    setProfileVisibility(value);
    updatePrivacySetting('profileVisibility', value);
  };

  const handleShowPostsToChange = (e) => {
    const value = e.target.value;
    setShowPostsTo(value);
    updatePrivacySetting('showPostsTo', value);
  };

  const handleWhoCanContactChange = (e) => {
    const value = e.target.value;
    setWhoCanContact(value);
    updatePrivacySetting('whoCanContact', value);
  };

  const handleActivityStatusToggle = (checked) => {
    setShowActivityStatus(checked);
    updatePrivacySetting('showActivityStatus', checked);
  };

  const handleDataSharingToggle = (checked) => {
    setDataSharing(checked);
    updatePrivacySetting('dataSharing', checked);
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
        {/* Profile Visibility */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-blue-600/20' : 'bg-blue-100'
            } flex items-center justify-center`}>
              <Eye className={`w-5 h-5 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Profile Visibility
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Who can see your profile
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['Public', 'Friends', 'Private'].map((option) => (
              <button
                key={option}
                onClick={() => handleProfileVisibilityChange(option)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  profileVisibility === option
                    ? 'bg-teal-600 text-white shadow-lg'
                    : isDarkMode
                      ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Show Posts To */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-purple-600/20' : 'bg-purple-100'
            } flex items-center justify-center`}>
              <MessageSquare className={`w-5 h-5 ${
                isDarkMode ? 'text-purple-400' : 'text-purple-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Show Posts To
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Who can see your posts
              </p>
            </div>
          </div>

          <select
            value={showPostsTo}
            onChange={handleShowPostsToChange}
            className={`w-full px-4 py-3 ${
              isDarkMode 
                ? 'bg-slate-700/50 border-slate-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } border rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-500`}
          >
            <option>Everyone</option>
            <option>Friends Only</option>
            <option>Only Me</option>
          </select>
        </div>

        {/* Who Can Contact */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl ${
              isDarkMode ? 'bg-green-600/20' : 'bg-green-100'
            } flex items-center justify-center`}>
              <Mail className={`w-5 h-5 ${
                isDarkMode ? 'text-green-400' : 'text-green-600'
              }`} />
            </div>
            <div>
              <h3 className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-semibold`}>
                Who Can Contact You
              </h3>
              <p className={`${
                isDarkMode ? 'text-slate-400' : 'text-gray-600'
              } text-sm`}>
                Control who can message you
              </p>
            </div>
          </div>

          <select
            value={whoCanContact}
            onChange={handleWhoCanContactChange}
            className={`w-full px-4 py-3 ${
              isDarkMode 
                ? 'bg-slate-700/50 border-slate-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } border rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-500`}
          >
            <option>Everyone</option>
            <option>Friends Only</option>
            <option>No One</option>
          </select>
        </div>

        {/* Activity Status */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-orange-600/20' : 'bg-orange-100'
              } flex items-center justify-center`}>
                <Activity className={`w-5 h-5 ${
                  isDarkMode ? 'text-orange-400' : 'text-orange-600'
                }`} />
              </div>
              <div>
                <h3 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold`}>
                  Show Activity Status
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Let others see when you're active
                </p>
              </div>
            </div>
            <Switch
              checked={showActivityStatus}
              onCheckedChange={handleActivityStatusToggle}
              className="data-[state=checked]:bg-teal-600"
            />
          </div>
        </div>

        {/* Data Sharing */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-red-600/20' : 'bg-red-100'
              } flex items-center justify-center`}>
                <BarChart3 className={`w-5 h-5 ${
                  isDarkMode ? 'text-red-400' : 'text-red-600'
                }`} />
              </div>
              <div>
                <h3 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold`}>
                  Data Sharing
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Share anonymous usage data
                </p>
              </div>
            </div>
            <Switch
              checked={dataSharing}
              onCheckedChange={handleDataSharingToggle}
              className="data-[state=checked]:bg-teal-600"
            />
          </div>
        </div>
      </div>
    </>
  );
}
