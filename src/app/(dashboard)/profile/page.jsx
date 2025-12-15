'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { 
  User as UserIcon, 
  Lock, 
  Grid3x3, 
  Globe, 
  Bell, 
  Palette, 
  Accessibility, 
  LogOut,
  ChevronRight,
  Calendar,
  MessageSquare,
  ThumbsUp,
  Award,
  Settings as SettingsIcon
} from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [customFeed, setCustomFeed] = useState(true);
  const [showFeedSettings, setShowFeedSettings] = useState(false);
  const [userStats, setUserStats] = useState({
    posts: 0,
    likes: 0,
    badges: 0
  });
  const [joinDate, setJoinDate] = useState('');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    fetchUserStats();
    fetchUserPreferences();
  }, [user, router]);

  const fetchUserStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserStats(data.stats);
        setJoinDate(data.joinDate);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchUserPreferences = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/preferences', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setCustomFeed(data.customFeed || false);
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    }
  };

  const handleCustomFeedToggle = async (checked) => {
    setCustomFeed(checked);
    setShowFeedSettings(checked);
    
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ customFeed: checked }),
      });
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const formatJoinDate = (date) => {
    if (!date) return 'Recently';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <>
      {/* Profile Section */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* User Info Card */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-8 border text-center shadow-sm`}>
          {/* Avatar */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-teal-600 mb-4">
            <UserIcon className="w-12 h-12 text-white" />
          </div>

          {/* Username */}
          <h2 className={`text-xl font-semibold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-2`}>
            {user?.full_name || 'User123'}
          </h2>

          {/* Join Date */}
          <p className={`${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          } text-sm flex items-center justify-center gap-2`}>
            Active since {formatJoinDate(joinDate)}
            <Calendar className="w-4 h-4" />
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          {/* Posts */}
          <div className={`${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-4 border text-center shadow-sm`}>
            <div className={`text-3xl font-bold ${
              isDarkMode ? 'text-teal-400' : 'text-teal-600'
            } mb-1`}>
              {userStats.posts}
            </div>
            <div className={`flex items-center justify-center gap-1 ${
              isDarkMode ? 'text-slate-300' : 'text-gray-600'
            } text-sm`}>
              <MessageSquare className="w-4 h-4" />
              Posts
            </div>
          </div>

          {/* Likes */}
          <div className={`${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-4 border text-center shadow-sm`}>
            <div className={`text-3xl font-bold ${
              isDarkMode ? 'text-pink-400' : 'text-pink-600'
            } mb-1`}>
              {userStats.likes}
            </div>
            <div className={`flex items-center justify-center gap-1 ${
              isDarkMode ? 'text-slate-300' : 'text-gray-600'
            } text-sm`}>
              <ThumbsUp className="w-4 h-4" />
              Likes
            </div>
          </div>

          {/* Badges */}
          <div className={`${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-4 border text-center shadow-sm`}>
            <div className={`text-3xl font-bold ${
              isDarkMode ? 'text-orange-400' : 'text-orange-600'
            } mb-1`}>
              {userStats.badges}
            </div>
            <div className={`flex items-center justify-center gap-1 ${
              isDarkMode ? 'text-slate-300' : 'text-gray-600'
            } text-sm`}>
              <Award className="w-4 h-4" />
              Badges
            </div>
          </div>
        </div>

        {/* Settings Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <SettingsIcon className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Settings
            </h3>
          </div>

          {/* Privacy Settings */}
          <button
            onClick={() => router.push('/settings/privacy')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-yellow-600/20' : 'bg-yellow-100'
              } flex items-center justify-center`}>
                <Lock className={`w-5 h-5 ${
                  isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Privacy Settings
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Feed Preferences */}
          <button
            onClick={() => router.push('/settings/feed')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-slate-600/20' : 'bg-gray-100'
              } flex items-center justify-center`}>
                <Grid3x3 className={`w-5 h-5 ${
                  isDarkMode ? 'text-slate-300' : 'text-gray-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Feed Preferences
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Location & Language */}
          <button
            onClick={() => router.push('/settings/location')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-green-600/20' : 'bg-green-100'
              } flex items-center justify-center`}>
                <Globe className={`w-5 h-5 ${
                  isDarkMode ? 'text-green-400' : 'text-green-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Location & Language
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Notifications */}
          <button
            onClick={() => router.push('/settings/notifications')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-orange-600/20' : 'bg-orange-100'
              } flex items-center justify-center`}>
                <Bell className={`w-5 h-5 ${
                  isDarkMode ? 'text-orange-400' : 'text-orange-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Notifications
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Experience Mode */}
          <button
            onClick={() => router.push('/settings/experience')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-purple-600/20' : 'bg-purple-100'
              } flex items-center justify-center`}>
                <Palette className={`w-5 h-5 ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Experience Mode
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Accessibility */}
          <button
            onClick={() => router.push('/settings/accessibility')}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-gray-200 hover:bg-gray-50'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-between transition-all group shadow-sm`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${
                isDarkMode ? 'bg-blue-600/20' : 'bg-blue-100'
              } flex items-center justify-center`}>
                <Accessibility className={`w-5 h-5 ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`} />
              </div>
              <span className={`${
                isDarkMode ? 'text-white' : 'text-gray-900'
              } font-medium`}>
                Accessibility
              </span>
            </div>
            <ChevronRight className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-400 group-hover:text-slate-300' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`} />
          </button>

          {/* Custom Feed Toggle */}
          <div className={`${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${
                  isDarkMode ? 'bg-teal-600/20' : 'bg-teal-100'
                } flex items-center justify-center`}>
                  <Grid3x3 className={`w-5 h-5 ${
                    isDarkMode ? 'text-teal-400' : 'text-teal-600'
                  }`} />
                </div>
                <span className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-medium`}>
                  Custom Feed
                </span>
              </div>
              <Switch
                checked={customFeed}
                onCheckedChange={handleCustomFeedToggle}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Custom Feed Settings */}
            {showFeedSettings && customFeed && (
              <div className={`space-y-3 mt-4 pt-4 border-t ${
                isDarkMode ? 'border-slate-700' : 'border-gray-200'
              }`}>
                {/* Country */}
                <div>
                  <label className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-xs font-medium mb-2 block`}>
                    Country
                  </label>
                  <button className={`w-full ${
                    isDarkMode 
                      ? 'bg-slate-700/50 hover:bg-slate-700' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  } rounded-xl p-3 flex items-center justify-between transition`}>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇬🇧</span>
                      <span className={`${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      } text-sm`}>
                        United Kingdom
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-400'
                    }`} />
                  </button>
                </div>

                {/* Age Group */}
                <div>
                  <label className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-xs font-medium mb-2 block`}>
                    Age Group
                  </label>
                  <button className={`w-full ${
                    isDarkMode 
                      ? 'bg-slate-700/50 hover:bg-slate-700' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  } rounded-xl p-3 flex items-center justify-between transition`}>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">👤</span>
                      <span className={`${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      } text-sm`}>
                        25-34
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${
                      isDarkMode ? 'text-slate-400' : 'text-gray-400'
                    }`} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Log Out Button */}
          <button
            onClick={handleLogout}
            className={`w-full ${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700 hover:bg-red-900/20 hover:border-red-500/50' 
                : 'bg-white border-gray-200 hover:bg-red-50 hover:border-red-200'
            } backdrop-blur-sm rounded-2xl p-4 border flex items-center justify-center gap-2 transition-all group shadow-sm`}
          >
            <LogOut className={`w-5 h-5 ${
              isDarkMode 
                ? 'text-slate-300 group-hover:text-red-400' 
                : 'text-gray-600 group-hover:text-red-600'
            }`} />
            <span className={`font-medium ${
              isDarkMode 
                ? 'text-white group-hover:text-red-400' 
                : 'text-gray-900 group-hover:text-red-600'
            }`}>
              Log Out
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
