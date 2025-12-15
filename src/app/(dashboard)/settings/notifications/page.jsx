'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { Bell, AlertTriangle, Newspaper, MessageSquare, ThumbsUp, Mail, Award, TrendingUp as TrendingIcon, Volume2 } from 'lucide-react';

export default function NotificationsPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  // Push Notifications
  const [criticalAlerts, setCriticalAlerts] = useState(true);
  const [newPosts, setNewPosts] = useState(true);
  const [commentsReplies, setCommentsReplies] = useState(false);
  const [likesReactions, setLikesReactions] = useState(false);

  // Email Notifications
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [badgeAchievements, setBadgeAchievements] = useState(true);
  const [trendingThreats, setTrendingThreats] = useState(false);

  // Quiet Hours
  const [enableQuietHours, setEnableQuietHours] = useState(false);
  const [quietHoursFrom, setQuietHoursFrom] = useState('10:00 PM');
  const [quietHoursTo, setQuietHoursTo] = useState('7:00 AM');

  const timeOptions = [
    '12:00 AM', '1:00 AM', '2:00 AM', '3:00 AM', '4:00 AM', '5:00 AM',
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchNotificationSettings();
  }, [user, router]);

  const fetchNotificationSettings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/notification-settings', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setCriticalAlerts(data.criticalAlerts !== false);
        setNewPosts(data.newPosts !== false);
        setCommentsReplies(data.commentsReplies === true);
        setLikesReactions(data.likesReactions === true);
        setWeeklySummary(data.weeklySummary !== false);
        setBadgeAchievements(data.badgeAchievements !== false);
        setTrendingThreats(data.trendingThreats === true);
        setEnableQuietHours(data.enableQuietHours === true);
        setQuietHoursFrom(data.quietHoursFrom || '10:00 PM');
        setQuietHoursTo(data.quietHoursTo || '7:00 AM');
      }
    } catch (error) {
      console.error('Error fetching notification settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateNotificationSetting = async (setting, value) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/notification-settings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ [setting]: value }),
      });
    } catch (error) {
      console.error('Error updating notification setting:', error);
    }
  };

  const handleToggle = (setting, currentValue, setter) => {
    const newValue = !currentValue;
    setter(newValue);
    updateNotificationSetting(setting, newValue);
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
        {/* Push Notifications Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Bell className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Push Notifications
            </h3>
          </div>

          <div className="space-y-3">
            {/* Critical Alerts */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <AlertTriangle className={`w-5 h-5 ${
                  isDarkMode ? 'text-red-400' : 'text-red-500'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Critical Alerts
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Major security threats
                  </p>
                </div>
              </div>
              <Switch
                checked={criticalAlerts}
                onCheckedChange={() => handleToggle('criticalAlerts', criticalAlerts, setCriticalAlerts)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* New Posts */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Newspaper className={`w-5 h-5 ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    New Posts
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    From people you follow
                  </p>
                </div>
              </div>
              <Switch
                checked={newPosts}
                onCheckedChange={() => handleToggle('newPosts', newPosts, setNewPosts)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Comments & Replies */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <MessageSquare className={`w-5 h-5 ${
                  isDarkMode ? 'text-green-400' : 'text-green-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Comments & Replies
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    On your posts
                  </p>
                </div>
              </div>
              <Switch
                checked={commentsReplies}
                onCheckedChange={() => handleToggle('commentsReplies', commentsReplies, setCommentsReplies)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Likes & Reactions */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <ThumbsUp className={`w-5 h-5 ${
                  isDarkMode ? 'text-pink-400' : 'text-pink-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Likes & Reactions
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    On your content
                  </p>
                </div>
              </div>
              <Switch
                checked={likesReactions}
                onCheckedChange={() => handleToggle('likesReactions', likesReactions, setLikesReactions)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Email Notifications Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Mail className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Email Notifications
            </h3>
          </div>

          <div className="space-y-3">
            {/* Weekly Summary */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Mail className={`w-5 h-5 ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Weekly Summary
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Updates & highlights
                  </p>
                </div>
              </div>
              <Switch
                checked={weeklySummary}
                onCheckedChange={() => handleToggle('weeklySummary', weeklySummary, setWeeklySummary)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Badge Achievements */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Award className={`w-5 h-5 ${
                  isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Badge Achievements
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    When you earn badges
                  </p>
                </div>
              </div>
              <Switch
                checked={badgeAchievements}
                onCheckedChange={() => handleToggle('badgeAchievements', badgeAchievements, setBadgeAchievements)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Trending Threats */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <TrendingIcon className={`w-5 h-5 ${
                  isDarkMode ? 'text-orange-400' : 'text-orange-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Trending Threats
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Important security updates
                  </p>
                </div>
              </div>
              <Switch
                checked={trendingThreats}
                onCheckedChange={() => handleToggle('trendingThreats', trendingThreats, setTrendingThreats)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Quiet Hours */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Volume2 className={`w-5 h-5 ${
                isDarkMode ? 'text-teal-400' : 'text-teal-600'
              }`} />
              <div>
                <h3 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold`}>
                  Quiet Hours
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Mute notifications
                </p>
              </div>
            </div>
            <Switch
              checked={enableQuietHours}
              onCheckedChange={(checked) => {
                setEnableQuietHours(checked);
                updateNotificationSetting('enableQuietHours', checked);
              }}
              className="data-[state=checked]:bg-teal-600"
            />
          </div>

          {enableQuietHours && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-xs font-medium mb-2 block`}>
                  From
                </label>
                <select
                  value={quietHoursFrom}
                  onChange={(e) => {
                    setQuietHoursFrom(e.target.value);
                    updateNotificationSetting('quietHoursFrom', e.target.value);
                  }}
                  className={`w-full px-3 py-2 ${
                    isDarkMode 
                      ? 'bg-slate-700/50 border-slate-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } border rounded-lg text-sm`}
                >
                  {timeOptions.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-xs font-medium mb-2 block`}>
                  To
                </label>
                <select
                  value={quietHoursTo}
                  onChange={(e) => {
                    setQuietHoursTo(e.target.value);
                    updateNotificationSetting('quietHoursTo', e.target.value);
                  }}
                  className={`w-full px-3 py-2 ${
                    isDarkMode 
                      ? 'bg-slate-700/50 border-slate-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  } border rounded-lg text-sm`}
                >
                  {timeOptions.map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
