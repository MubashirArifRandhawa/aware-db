'use client';

import { usePathname, useRouter } from 'next/navigation';
import { ShieldCheck, Sun, Moon, Home, TrendingUp, PlusCircle, User } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isDarkMode, toggleTheme } = useTheme();

  const isActive = (path) => pathname === path;

  return (
    <div className={`min-h-screen ${
      isDarkMode 
        ? 'bg-gradient-to-b from-slate-900 to-slate-800' 
        : 'bg-gradient-to-b from-gray-50 to-white'
    } pb-20`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${
        isDarkMode ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-gray-200'
      } backdrop-blur-sm border-b shadow-sm`}>
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className={`w-7 h-7 ${
                isDarkMode ? 'text-teal-400' : 'text-teal-600'
              }`} />
              <h1 className={`text-2xl font-bold ${
                isDarkMode ? 'text-teal-400' : 'text-teal-600'
              }`}>
                Aware
              </h1>
            </div>
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full ${
                isDarkMode 
                  ? 'bg-slate-700/50 hover:bg-slate-700' 
                  : 'bg-gray-200 hover:bg-gray-300'
              } transition`}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>
          </div>
          <p className={`${
            isDarkMode ? 'text-teal-300' : 'text-teal-600'
          } text-xs text-center mt-2`}>
            Learn • Share • Stay Secure
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Bottom Navigation */}
      <div className={`fixed bottom-0 left-0 right-0 ${
        isDarkMode ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-gray-200'
      } backdrop-blur-sm border-t shadow-lg z-50`}>
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <button
              onClick={() => router.push('/dashboard')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive('/dashboard') 
                  ? isDarkMode ? 'text-teal-400' : 'text-teal-600'
                  : isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">Home</span>
            </button>

            <button
              onClick={() => router.push('/trends')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive('/trends') 
                  ? isDarkMode ? 'text-teal-400' : 'text-teal-600'
                  : isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <TrendingUp className="w-6 h-6" />
              <span className="text-xs font-medium">Trends</span>
            </button>

            <button
              onClick={() => router.push('/create-post')}
              className="flex flex-col items-center gap-1 transition-colors"
            >
              <div className={`w-12 h-12 -mt-6 bg-teal-600 hover:bg-teal-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition`}>
                <PlusCircle className="w-7 h-7 text-white" />
              </div>
              <span className={`text-xs font-medium ${
                isDarkMode ? 'text-slate-400' : 'text-gray-500'
              }`}>
                Post
              </span>
            </button>

            <button
              onClick={() => router.push('/profile')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive('/profile') 
                  ? isDarkMode ? 'text-teal-400' : 'text-teal-600'
                  : isDarkMode ? 'text-slate-400 hover:text-slate-300' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
