'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Briefcase, Sparkles, Check } from 'lucide-react';

export default function ExperienceModePage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [experienceMode, setExperienceMode] = useState('Professional');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    fetchExperienceMode();
  }, [user, router]);

  const fetchExperienceMode = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/experience-mode', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setExperienceMode(data.experienceMode || 'Professional');
      }
    } catch (error) {
      console.error('Error fetching experience mode:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateExperienceMode = async (mode) => {
    try {
      const token = localStorage.getItem('token');
      await fetch('/api/user/experience-mode', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ experienceMode: mode }),
      });
    } catch (error) {
      console.error('Error updating experience mode:', error);
    }
  };

  const handleModeChange = (mode) => {
    setExperienceMode(mode);
    updateExperienceMode(mode);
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
            Choose how you want to experience Aware. This affects the tone, visuals, and gamification level across the entire app.
          </p>
        </div>

        {/* Professional Mode */}
        <button
          onClick={() => handleModeChange('Professional')}
          className={`w-full ${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-6 border shadow-sm text-left transition-all ${
            experienceMode === 'Professional' 
              ? 'ring-2 ring-teal-500' 
              : 'hover:border-teal-500/50'
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${
                isDarkMode ? 'bg-blue-600/20' : 'bg-blue-100'
              } flex items-center justify-center`}>
                <Briefcase className={`w-6 h-6 ${
                  isDarkMode ? 'text-blue-400' : 'text-blue-600'
                }`} />
              </div>
              <div>
                <h3 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold text-lg`}>
                  Professional
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Clean & focused
                </p>
              </div>
            </div>
            {experienceMode === 'Professional' && (
              <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Minimal animations and effects
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Straightforward, factual language
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                No badges or gamification
              </p>
            </div>
          </div>
        </button>

        {/* Engaging Mode */}
        <button
          onClick={() => handleModeChange('Engaging')}
          className={`w-full ${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-6 border shadow-sm text-left transition-all ${
            experienceMode === 'Engaging' 
              ? 'ring-2 ring-teal-500' 
              : 'hover:border-teal-500/50'
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl ${
                isDarkMode ? 'bg-purple-600/20' : 'bg-purple-100'
              } flex items-center justify-center`}>
                <Sparkles className={`w-6 h-6 ${
                  isDarkMode ? 'text-purple-400' : 'text-purple-600'
                }`} />
              </div>
              <div>
                <h3 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold text-lg`}>
                  Engaging
                </h3>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Fun & interactive
                </p>
              </div>
            </div>
            {experienceMode === 'Engaging' && (
              <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Rich animations and visual feedback
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Friendly, conversational tone
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
              <p className={`${
                isDarkMode ? 'text-slate-300' : 'text-gray-700'
              } text-sm`}>
                Badges, achievements, and rewards
              </p>
            </div>
          </div>
        </button>
      </div>
    </>
  );
}
