'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { User, Mail, Lock, ShieldCheck, Check, X } from 'lucide-react';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  // Password validation states
  const [validation, setValidation] = useState({
    hasMinLength: false,
    hasLowerCase: false,
    hasUpperCase: false,
    hasNumber: false,
    hasSymbol: false,
  });

  // Real-time password validation
  useEffect(() => {
    if (password) {
      setValidation({
        hasMinLength: password.length >= 8,
        hasLowerCase: /[a-z]/.test(password),
        hasUpperCase: /[A-Z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      });
    }
  }, [password]);

  const isPasswordValid = () => {
    return Object.values(validation).every(v => v === true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!isPasswordValid()) {
      setError('Please meet all password requirements');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!agreedToTerms) {
      setError('Please agree to the Terms & Conditions and Privacy Policy');
      return;
    }

    setIsLoading(true);

    try {
      await signup(fullName, email, password);
      router.push('/welcome');
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const strength = Object.values(validation).filter(v => v).length;
    if (strength <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
    if (strength <= 4) return { label: 'Medium', color: 'bg-yellow-500', width: '66%' };
    return { label: 'Strong', color: 'bg-green-500', width: '100%' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
            <h1 className="text-4xl font-bold text-teal-400">Aware</h1>
          </div>
          <p className="text-teal-300 text-sm">Learn • Share • Stay Secure</p>
        </div>

        {/* Signup Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
            Create Account ✏️
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name Field */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white text-sm">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name..."
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>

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
                  onFocus={() => setShowValidation(true)}
                  required
                  className={`pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:ring-2 ${
                    password && isPasswordValid()
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                      : password
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                      : 'focus:border-teal-500 focus:ring-teal-500'
                  }`}
                />
              </div>

              {/* Password Strength Bar */}
              {password && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Password Strength</span>
                    <span className={`font-medium ${
                      passwordStrength.label === 'Weak' ? 'text-red-400' :
                      passwordStrength.label === 'Medium' ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${passwordStrength.color} transition-all duration-300`}
                      style={{ width: passwordStrength.width }}
                    />
                  </div>
                </div>
              )}

              {/* Password Requirements */}
              {showValidation && password && (
                <div className="bg-white rounded-lg p-4 space-y-2 shadow-lg">
                  <p className="text-xs font-medium text-slate-700 mb-2">
                    Password must contain:
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {/* 8+ characters */}
                    <div className="flex items-center gap-1.5">
                      {validation.hasMinLength ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={validation.hasMinLength ? 'text-green-600' : 'text-red-500'}>
                        8+ chars
                      </span>
                    </div>

                    {/* A-Z */}
                    <div className="flex items-center gap-1.5">
                      {validation.hasUpperCase ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={validation.hasUpperCase ? 'text-green-600' : 'text-red-500'}>
                        A-Z
                      </span>
                    </div>

                    {/* a-z */}
                    <div className="flex items-center gap-1.5">
                      {validation.hasLowerCase ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={validation.hasLowerCase ? 'text-green-600' : 'text-red-500'}>
                        a-z
                      </span>
                    </div>

                    {/* 0-9 */}
                    <div className="flex items-center gap-1.5">
                      {validation.hasNumber ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={validation.hasNumber ? 'text-green-600' : 'text-red-500'}>
                        0-9
                      </span>
                    </div>

                    {/* Symbol */}
                    <div className="flex items-center gap-1.5 col-span-2">
                      {validation.hasSymbol ? (
                        <Check className="w-4 h-4 text-green-500" />
                      ) : (
                        <X className="w-4 h-4 text-red-500" />
                      )}
                      <span className={validation.hasSymbol ? 'text-green-600' : 'text-red-500'}>
                        Symbol (!@#$%^&*)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white text-sm">
                Confirm Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password..."
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:ring-2 ${
                    confirmPassword && password === confirmPassword
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                      : confirmPassword
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                      : 'focus:border-teal-500 focus:ring-teal-500'
                  }`}
                />
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <X className="w-3 h-3" />
                  Passwords do not match
                </p>
              )}
              {confirmPassword && password === confirmPassword && (
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Passwords match
                </p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked)}
                className="mt-1 border-slate-500 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
              />
              <label htmlFor="terms" className="text-sm text-slate-300 leading-tight cursor-pointer">
                I agree to the{' '}
                <Link href="/terms" className="text-teal-400 hover:text-teal-300">
                  Terms & Conditions
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-teal-400 hover:text-teal-300">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Sign Up Button */}
            <Button
              type="submit"
              disabled={isLoading || !isPasswordValid() || password !== confirmPassword || !agreedToTerms}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-6 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-slate-300 text-sm">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-teal-400 font-medium hover:text-teal-300 transition"
              >
                Log in 🔍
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
