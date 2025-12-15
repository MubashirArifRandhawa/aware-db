'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { 
  TrendingUp,
  Flame,
  Mail,
  Phone,
  MessageSquare,
  Smartphone,
  Lock,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Activity
} from 'lucide-react';

export default function TrendsPage() {
  const { user } = useAuth();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const [timeFilter, setTimeFilter] = useState('This Week');
  const [expandedThreat, setExpandedThreat] = useState(null);
  const [stats, setStats] = useState({
    totalThreats: 0,
    mostActive: 'Phishing'
  });
  const [threats, setThreats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
  }, [user, router]);

  useEffect(() => {
    if (user) {
      fetchTrends();
    }
  }, [timeFilter, user]);

  const fetchTrends = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/trends?period=${encodeURIComponent(timeFilter)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setThreats(data.threats);
        console.log(data)
      } else {
        console.error('Failed to fetch trends');
      }
    } catch (error) {
      console.error('Error fetching trends:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (filter) => {
    setTimeFilter(filter);
    setExpandedThreat(null);
  };

  const toggleAccordion = (threatId) => {
    setExpandedThreat(expandedThreat === threatId ? null : threatId);
  };

  const handleReportThreat = (threatType) => {
    router.push(`/report-threat?type=${encodeURIComponent(threatType)}`);
  };

  const getThreatIcon = (type) => {
    switch (type) {
      case 'Phishing Emails':
        return <Mail className="w-6 h-6" />;
      case 'Fake Support Calls':
        return <Phone className="w-6 h-6" />;
      case 'SMS Scams':
        return <MessageSquare className="w-6 h-6" />;
      case 'Social Media Scams':
        return <Smartphone className="w-6 h-6" />;
      case 'Ransomware':
        return <Lock className="w-6 h-6" />;
      default:
        return <AlertTriangle className="w-6 h-6" />;
    }
  };

  const getThreatColor = (type) => {
    switch (type) {
      case 'Phishing Emails':
        return 'bg-red-500';
      case 'Fake Support Calls':
        return 'bg-orange-500';
      case 'SMS Scams':
        return 'bg-green-500';
      case 'Social Media Scams':
        return 'bg-purple-500';
      case 'Ransomware':
        return 'bg-cyan-500';
      default:
        return isDarkMode ? 'bg-slate-500' : 'bg-gray-500';
    }
  };

  return (
    <>
      {/* Time Filter Buttons */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex gap-3">
          <button
            onClick={() => handleFilterChange('This Week')}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              timeFilter === 'This Week'
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/30'
                : isDarkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => handleFilterChange('This Month')}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              timeFilter === 'This Month'
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/30'
                : isDarkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => handleFilterChange('All Time')}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              timeFilter === 'All Time'
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/30'
                : isDarkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="max-w-2xl mx-auto px-4 flex items-center justify-center py-20">
          <div className="inline-block w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="max-w-2xl mx-auto px-4">
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Total Threats */}
              <div className={`${
                isDarkMode 
                  ? 'bg-slate-800/60 border-slate-700' 
                  : 'bg-white border-gray-200'
              } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
                <div className="flex items-center gap-2 mb-2">
                  <Activity className={`w-4 h-4 ${
                    isDarkMode ? 'text-slate-400' : 'text-gray-500'
                  }`} />
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Total Threats
                  </p>
                </div>
                <p className={`text-3xl font-bold ${
                  isDarkMode ? 'text-teal-400' : 'text-teal-600'
                }`}>
                  {stats.totalThreats.toLocaleString()}
                </p>
              </div>

              {/* Most Active */}
              <div className={`${
                isDarkMode 
                  ? 'bg-slate-800/60 border-slate-700' 
                  : 'bg-white border-gray-200'
              } backdrop-blur-sm rounded-2xl p-5 border shadow-sm`}>
                <div className="flex items-center gap-2 mb-2">
                  <Flame className={`w-4 h-4 ${
                    isDarkMode ? 'text-orange-400' : 'text-orange-500'
                  }`} />
                  <p className={`${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  } text-sm`}>
                    Most Active
                  </p>
                </div>
                <p className={`text-2xl font-bold ${
                  isDarkMode ? 'text-red-400' : 'text-red-600'
                }`}>
                  {stats.mostActive}
                </p>
              </div>
            </div>

            {/* Trending Threats Section */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-4">
                <h2 className={`${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                } text-lg font-semibold`}>
                  Trending Threats
                </h2>
                <div className={`w-6 h-6 ${
                  isDarkMode ? 'bg-white' : 'bg-teal-600'
                } rounded flex items-center justify-center`}>
                  <TrendingUp className={`w-4 h-4 ${
                    isDarkMode ? 'text-slate-900' : 'text-white'
                  }`} />
                </div>
              </div>

              {threats.length === 0 ? (
                <div className="text-center py-12">
                  <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>
                    No threats found for this period
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {threats.map((threat) => (
                    <div
                      key={threat.id}
                      className={`${
                        isDarkMode 
                          ? 'bg-slate-800/60 border-slate-700' 
                          : 'bg-white border-gray-200'
                      } backdrop-blur-sm rounded-2xl border overflow-hidden shadow-sm`}
                    >
                      {/* Threat Header */}
                      <button
                        onClick={() => toggleAccordion(threat.id)}
                        className={`w-full p-4 flex items-center justify-between ${
                          isDarkMode ? 'hover:bg-slate-700/30' : 'hover:bg-gray-50'
                        } transition`}
                      >
                        <div className="flex items-center gap-4 flex-1">
                          {/* Icon */}
                          <div className={`w-12 h-12 ${getThreatColor(threat.type)} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                            {getThreatIcon(threat.type)}
                          </div>

                          {/* Threat Info */}
                          <div className="text-left flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className={`${
                                isDarkMode ? 'text-white' : 'text-gray-900'
                              } font-semibold`}>
                                {threat.type}
                              </h3>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                threat.changePercent > 0 
                                  ? 'bg-red-500/20 text-red-400' 
                                  : 'bg-green-500/20 text-green-400'
                              }`}>
                                {threat.changePercent > 0 ? '↗' : '↘'} {Math.abs(threat.changePercent)}%
                              </span>
                            </div>
                            <p className={`${
                              isDarkMode ? 'text-slate-400' : 'text-gray-600'
                            } text-sm`}>
                              <span className={`${
                                isDarkMode ? 'text-white' : 'text-gray-900'
                              } font-semibold text-lg`}>
                                {threat.reports.toLocaleString()}
                              </span> reports
                            </p>
                          </div>

                          {/* Expand Icon */}
                          {expandedThreat === threat.id ? (
                            <ChevronUp className={`w-5 h-5 ${
                              isDarkMode ? 'text-white' : 'text-gray-700'
                            } flex-shrink-0`} />
                          ) : (
                            <ChevronDown className={`w-5 h-5 ${
                              isDarkMode ? 'text-white' : 'text-gray-700'
                            } flex-shrink-0`} />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      {expandedThreat === threat.id && (
                        <div className={`px-4 pb-4 border-t ${
                          isDarkMode ? 'border-slate-700' : 'border-gray-200'
                        } animate-fadeIn`}>
                          <div className="pt-4 space-y-4">
                            {/* What is this? */}
                            <div>
                              <h4 className={`${
                                isDarkMode ? 'text-white' : 'text-gray-900'
                              } font-semibold mb-2`}>
                                What is this?
                              </h4>
                              <p className={`${
                                isDarkMode ? 'text-slate-300' : 'text-gray-700'
                              } text-sm leading-relaxed`}>
                                {threat.description}
                              </p>
                            </div>

                            {/* Protection Tips */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Check className={`w-4 h-4 ${
                                  isDarkMode ? 'text-teal-400' : 'text-teal-600'
                                }`} />
                                <h4 className={`${
                                  isDarkMode ? 'text-white' : 'text-gray-900'
                                } font-semibold`}>
                                  Protection Tips
                                </h4>
                              </div>
                              <div className="space-y-2">
                                {threat.protectionTips.map((tip, index) => (
                                  <div key={index} className="flex items-start gap-2">
                                    <Check className={`w-4 h-4 ${
                                      isDarkMode ? 'text-teal-400' : 'text-teal-600'
                                    } mt-0.5 flex-shrink-0`} />
                                    <p className={`${
                                      isDarkMode ? 'text-slate-300' : 'text-gray-700'
                                    } text-sm`}>
                                      {tip}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Report Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleReportThreat(threat.type);
                              }}
                              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition shadow-md"
                            >
                              Report This Threat
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stay Alert Banner */}
            <div className={`${
              isDarkMode 
                ? 'bg-gradient-to-r from-teal-600/20 to-teal-800/20 border-teal-500/30' 
                : 'bg-gradient-to-r from-teal-50 to-teal-100 border-teal-200'
            } backdrop-blur-sm rounded-2xl p-5 border mb-6`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${
                  isDarkMode ? 'bg-teal-500' : 'bg-teal-600'
                } rounded-full flex items-center justify-center flex-shrink-0`}>
                  <AlertTriangle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className={`${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  } font-semibold mb-2`}>
                    Stay Alert!
                  </h3>
                  <p className={`${
                    isDarkMode ? 'text-slate-300' : 'text-gray-700'
                  } text-sm leading-relaxed`}>
                    These trends show real threats affecting people like you. Share your experiences to help others stay safe.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
