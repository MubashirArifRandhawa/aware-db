'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  ShieldCheck, 
  Flag,
  CheckCircle
} from 'lucide-react';

export default function ReportThreatPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();
  const threatType = searchParams.get('type') || '';
  
  const [selectedReason, setSelectedReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const reportReasons = [
    {
      id: 'false',
      label: 'False Information',
      description: 'This threat information is not accurate or true'
    },
    {
      id: 'misleading',
      label: 'Misleading Content',
      description: 'The information is presented in a misleading way'
    },
    {
      id: 'spam',
      label: 'Spam',
      description: 'This appears to be spam or promotional content'
    },
    {
      id: 'inappropriate',
      label: 'Inappropriate',
      description: 'Contains offensive or inappropriate content'
    },
    {
      id: 'outdated',
      label: 'Outdated Information',
      description: 'This threat is no longer relevant or current'
    },
    {
      id: 'other',
      label: 'Other',
      description: 'Another reason not listed above'
    }
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedReason) {
      alert('Please select a reason for reporting');
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/report-threat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          threatType,
          reason: reportReasons.find(r => r.id === selectedReason)?.label
        }),
      });

      if (response.ok) {
        setShowSuccess(true);
        setTimeout(() => {
          router.push('/trends');
        }, 2000);
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to submit report');
      }
    } catch (error) {
      console.error('Error reporting threat:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <div className={`min-h-screen ${
        isDarkMode 
          ? 'bg-gradient-to-b from-slate-900 to-slate-800' 
          : 'bg-gradient-to-b from-gray-50 to-white'
      } flex items-center justify-center px-4`}>
        <div className="text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className={`text-2xl font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          } mb-2`}>
            Report Submitted
          </h2>
          <p className={`${
            isDarkMode ? 'text-slate-300' : 'text-gray-600'
          } mb-4`}>
            Thank you for helping keep the community safe. We'll review this report.
          </p>
          <div className="inline-block w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Threat Type Display */}
          <div className={`${
            isDarkMode 
              ? 'bg-slate-800/60 border-slate-700' 
              : 'bg-white border-gray-200'
          } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
            <div className="flex items-center gap-3">
              <Flag className={`w-6 h-6 ${
                isDarkMode ? 'text-red-400' : 'text-red-500'
              }`} />
              <div>
                <p className={`${
                  isDarkMode ? 'text-slate-400' : 'text-gray-600'
                } text-sm`}>
                  Reporting Issue With
                </p>
                <p className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } font-semibold text-lg`}>
                  {threatType}
                </p>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className={`${
            isDarkMode 
              ? 'bg-blue-500/10 border-blue-500/30' 
              : 'bg-blue-50 border-blue-200'
          } border rounded-xl p-4`}>
            <div className="flex gap-3">
              <ShieldCheck className={`w-5 h-5 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              } flex-shrink-0 mt-0.5`} />
              <div>
                <p className={`${
                  isDarkMode ? 'text-blue-400' : 'text-blue-700'
                } font-semibold mb-1`}>
                  Why Report?
                </p>
                <p className={`${
                  isDarkMode ? 'text-slate-300' : 'text-gray-700'
                } text-sm`}>
                  Help us maintain accurate threat information by reporting false, misleading, or inappropriate content.
                </p>
              </div>
            </div>
          </div>

          {/* Report Reasons */}
          <div>
            <label className={`block ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            } font-medium mb-3`}>
              Why are you reporting this threat information? *
            </label>
            <div className="space-y-3">
              {reportReasons.map((reason) => (
                <button
                  key={reason.id}
                  type="button"
                  onClick={() => setSelectedReason(reason.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition ${
                    selectedReason === reason.id
                      ? 'border-teal-500 bg-teal-500/10'
                      : isDarkMode
                        ? 'border-slate-600 bg-slate-800/60 hover:border-slate-500'
                        : 'border-gray-300 bg-white hover:border-gray-400'
                  } shadow-sm`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0 ${
                      selectedReason === reason.id
                        ? 'border-teal-500 bg-teal-500'
                        : isDarkMode
                          ? 'border-slate-500'
                          : 'border-gray-400'
                    }`}>
                      {selectedReason === reason.id && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      } font-medium mb-1`}>
                        {reason.label}
                      </p>
                      <p className={`${
                        isDarkMode ? 'text-slate-400' : 'text-gray-600'
                      } text-sm`}>
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !selectedReason}
            className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
          >
            {isSubmitting ? (
              <>
                <div className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Submitting Report...
              </>
            ) : (
              <>
                <Flag className="w-5 h-5" />
                Submit Report
              </>
            )}
          </button>
        </form>
      </div>
    </>
  );
}
