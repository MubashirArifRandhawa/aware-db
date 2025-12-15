'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Sun, Briefcase, Sparkles } from 'lucide-react';

export default function WelcomePage() {
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleContinue = async () => {
    if (!selectedExperience) return;

    setIsLoading(true);

    try {
      // Save user preference
      const response = await fetch('/api/user/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          experienceType: selectedExperience,
        }),
      });

      if (response.ok) {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Error saving preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center pt-8 pb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex-1" />
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-8 h-8 text-teal-400" />
              <h1 className="text-3xl font-bold text-teal-400">Aware</h1>
            </div>
            <div className="flex-1 flex justify-end">
              <button className="p-2 rounded-full bg-slate-700/50 hover:bg-slate-700 transition">
                <Sun className="w-5 h-5 text-yellow-400" />
              </button>
            </div>
          </div>
          <p className="text-teal-300 text-sm">Learn • Share • Stay Secure</p>
        </div>

        {/* Welcome Card */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 mb-4 text-center border border-slate-700">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-600/20 mb-4">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
          </div>
          <h2 className="text-2xl font-semibold text-white mb-3">
            Welcome to Aware!
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Choose your experience to personalize how you learn about cybersecurity.
          </p>
        </div>

        {/* Professional Option */}
        <div
          onClick={() => setSelectedExperience('professional')}
          className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 mb-4 cursor-pointer transition-all border-2 ${
            selectedExperience === 'professional'
              ? 'border-teal-500 bg-slate-800/80'
              : 'border-slate-700 hover:border-slate-600'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-700/50 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-slate-300" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">
                Professional
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                Clean, focused interface with straightforward information. Minimal distractions, emphasis on practical security knowledge.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full">
                  Less icons
                </span>
                <span className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full">
                  Formal tone
                </span>
                <span className="px-3 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full">
                  Less gamification
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Engaging Option */}
        <div
          onClick={() => setSelectedExperience('engaging')}
          className={`bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 mb-4 cursor-pointer transition-all border-2 ${
            selectedExperience === 'engaging'
              ? 'border-teal-500 bg-slate-800/80'
              : 'border-slate-700 hover:border-slate-600'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-2">
                Engaging
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                Fun, interactive experience with achievements and badges. Gamified learning makes security exciting!
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-600/30 text-purple-300 text-xs rounded-full">
                  Full icons
                </span>
                <span className="px-3 py-1 bg-purple-600/30 text-purple-300 text-xs rounded-full">
                  Casual tone
                </span>
                <span className="px-3 py-1 bg-purple-600/30 text-purple-300 text-xs rounded-full">
                  Full gamification
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          disabled={!selectedExperience || isLoading}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-6 text-base mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Saving...' : 'Continue'}
        </Button>

        {/* Footer Note */}
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 text-center border border-slate-700/50">
          <p className="text-teal-300 text-sm">
            Don&apos;t worry! You can change this anytime in your settings.
          </p>
        </div>
      </div>
    </div>
  );
}
