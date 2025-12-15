'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { Newspaper, AlertTriangle, Lightbulb, HelpCircle, Mail, CreditCard, Link2, Users, Grid3x3 } from 'lucide-react';

export default function FeedPreferencesPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  // Content Types
  const [newsUpdates, setNewsUpdates] = useState(true);
  const [scamAlerts, setScamAlerts] = useState(true);
  const [tipsAdvice, setTipsAdvice] = useState(true);
  const [questions, setQuestions] = useState(false);

  // Threat Categories
  const [phishing, setPhishing] = useState(true);
  const [financialScams, setFinancialScams] = useState(true);
  const [malware, setMalware] = useState(true);
  const [socialEngineering, setSocialEngineering] = useState(false);

  // Feed Sorting
  const [feedSorting, setFeedSorting] = useState('Most Recent');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchFeedPreferences();
  }, [user, router]);

  const fetchFeedPreferences = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/feed-preferences', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setNewsUpdates(data.newsUpdates !== false);
        setScamAlerts(data.scamAlerts !== false);
        setTipsAdvice(data.tipsAdvice !== false);
        setQuestions(data.questions === true);
        setPhishing(data.phishing !== false);
        setFinancialScams(data.financialScams !== false);
        setMalware(data.malware !== false);
        setSocialEngineering(data.socialEngineering === true);
        setFeedSorting(data.feedSorting || 'Most Recent');
      }
    } catch (error) {
      console.error('Error fetching feed preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateFeedPreference = async (setting, value) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/feed-preferences', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ [setting]: value }),
      });
    } catch (error) {
      console.error('Error updating feed preference:', error);
    }
  };

  const handleToggle = (setting, currentValue, setter) => {
    const newValue = !currentValue;
    setter(newValue);
    updateFeedPreference(setting, newValue);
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
        {/* Content Types Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <Grid3x3 className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Content Types
            </h3>
          </div>

          <div className="space-y-3">
            {/* News Updates */}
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
                    News & Updates
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Latest security news
                  </p>
                </div>
              </div>
              <Switch
                checked={newsUpdates}
                onCheckedChange={() => handleToggle('newsUpdates', newsUpdates, setNewsUpdates)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Scam Alerts */}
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
                    Scam Alerts
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Warnings about threats
                  </p>
                </div>
              </div>
              <Switch
                checked={scamAlerts}
                onCheckedChange={() => handleToggle('scamAlerts', scamAlerts, setScamAlerts)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Tips & Advice */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Lightbulb className={`w-5 h-5 ${
                  isDarkMode ? 'text-yellow-400' : 'text-yellow-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Tips & Advice
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Security recommendations
                  </p>
                </div>
              </div>
              <Switch
                checked={tipsAdvice}
                onCheckedChange={() => handleToggle('tipsAdvice', tipsAdvice, setTipsAdvice)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Questions */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <HelpCircle className={`w-5 h-5 ${
                  isDarkMode ? 'text-green-400' : 'text-green-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Questions
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Community questions
                  </p>
                </div>
              </div>
              <Switch
                checked={questions}
                onCheckedChange={() => handleToggle('questions', questions, setQuestions)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Threat Categories Section */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-2">
            <AlertTriangle className={`w-5 h-5 ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`} />
            <h3 className={`${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-semibold`}>
              Threat Categories
            </h3>
          </div>

          <div className="space-y-3">
            {/* Phishing */}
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
                    Phishing
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Email & message scams
                  </p>
                </div>
              </div>
              <Switch
                checked={phishing}
                onCheckedChange={() => handleToggle('phishing', phishing, setPhishing)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Financial Scams */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <CreditCard className={`w-5 h-5 ${
                  isDarkMode ? 'text-orange-400' : 'text-orange-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Financial Scams
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Payment fraud
                  </p>
                </div>
              </div>
              <Switch
                checked={financialScams}
                onCheckedChange={() => handleToggle('financialScams', financialScams, setFinancialScams)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Malware */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Link2 className={`w-5 h-5 ${
                  isDarkMode ? 'text-pink-400' : 'text-pink-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Malware
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Viruses & ransomware
                  </p>
                </div>
              </div>
              <Switch
                checked={malware}
                onCheckedChange={() => handleToggle('malware', malware, setMalware)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>

            {/* Social Engineering */}
            <div className={`${
              isDarkMode 
                ? 'bg-slate-800/60 border-slate-700' 
                : 'bg-white border-gray-200'
            } backdrop-blur-sm rounded-2xl p-4 border shadow-sm flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <Users className={`w-5 h-5 ${
                  isDarkMode ? 'text-cyan-400' : 'text-cyan-600'
                }`} />
                <div>
                  <p className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-medium`}>
                    Social Engineering
                  </p>
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Manipulation tactics
                  </p>
                </div>
              </div>
              <Switch
                checked={socialEngineering}
                onCheckedChange={() => handleToggle('socialEngineering', socialEngineering, setSocialEngineering)}
                className="data-[state=checked]:bg-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Feed Sorting */}
        <div className={`${
          isDarkMode 
            ? 'bg-slate-800/60 border-slate-700' 
            : 'bg-white border-gray-200'
        } backdrop-blur-sm rounded-2xl p-4 border shadow-sm`}>
          <label className={`${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } font-semibold mb-3 block`}>
            Feed Sorting
          </label>
          <select
            value={feedSorting}
            onChange={(e) => {
              setFeedSorting(e.target.value);
              updateFeedPreference('feedSorting', e.target.value);
            }}
            className={`w-full px-4 py-3 ${
              isDarkMode 
                ? 'bg-slate-700/50 border-slate-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } border rounded-xl`}
          >
            <option>Most Recent</option>
            <option>Most Popular</option>
            <option>Most Relevant</option>
          </select>
        </div>
      </div>
    </>
  );
}
