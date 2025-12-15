'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, ShieldCheck, Sun } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // In handleSubmit function, update to:
    try {
    await login(email, password);
    
    // Check if user has set preferences
    const token = localStorage.getItem('token');
    const prefsResponse = await fetch('/api/user/preferences', {
        headers: {
        'Authorization': `Bearer ${token}`,
        },
    });
    
    const prefsData = await prefsResponse.json();
    
    if (!prefsData.experienceType) {
        router.push('/welcome');
    } else {
        router.push('/dashboard');
    }
    } catch (err) {
    setError(err.message || 'Login failed. Please try again.');
    }

  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
            <h1 className="text-4xl font-bold text-teal-400">Aware</h1>
          </div>
          <p className="text-teal-300 text-sm">Learn • Share • Stay Secure</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Welcome Back!</h2>
            <button className="p-2 rounded-full bg-slate-700/50 hover:bg-slate-700 transition">
              <Sun className="w-5 h-5 text-yellow-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white text-sm">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white text-sm">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-teal-400 text-sm hover:text-teal-300 transition"
              >
                Forgot password?
              </Link>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-6 text-base"
            >
              {isLoading ? 'Logging in...' : 'Log In'}
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-slate-300 text-sm">
              Don&apos;t have an account?{' '}
              <Link
                href="/signup"
                className="text-teal-400 font-medium hover:text-teal-300 transition"
              >
                Sign up 📋
              </Link>
            </p>
          </div>
        </div>

        {/* Why Join Section */}
        <div className="mt-6 bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <h3 className="text-teal-400 font-medium mb-4 flex items-center gap-2">
            <span className="text-lg">💡</span>
            Why Join Aware?
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3 text-slate-300">
              <span>🎓</span>
              Learn cybersecurity through real stories
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <span>🤝</span>
              Share experiences and help others
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <span>🏆</span>
              Earn badges for staying secure
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <span>📊</span>
              Track the latest cyber threats
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
