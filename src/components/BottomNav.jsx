'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Home, TrendingUp, PlusCircle, User } from 'lucide-react';

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm border-t border-slate-700 z-50">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          <button
            onClick={() => router.push('/dashboard')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/dashboard') ? 'text-teal-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>

          <button
            onClick={() => router.push('/trends')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/trends') ? 'text-teal-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-xs">Trends</span>
          </button>

          <button
            onClick={() => router.push('/create-post')}
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-teal-400 transition-colors"
          >
            <div className="w-12 h-12 -mt-6 bg-teal-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-teal-500/50 transition">
              <PlusCircle className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs">Post</span>
          </button>

          <button
            onClick={() => router.push('/profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/profile') ? 'text-teal-400' : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
