'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@heroui/react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Lock, Phone, Loader2, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) { setError('Name, email, and password are required.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      await register(name, email, password, phone || undefined);
      router.push('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-1 min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-pink-50" />
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] animate-pulse rounded-full bg-emerald-200/20 blur-[120px]" style={{ animationDuration: '8s' }} />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] animate-pulse rounded-full bg-pink-200/20 blur-[120px]" style={{ animationDuration: '10s' }} />
      <div className="absolute left-1/3 top-1/4 h-[300px] w-[300px] animate-pulse rounded-full bg-teal-200/15 blur-[100px]" style={{ animationDuration: '6s' }} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 m-auto flex w-full max-w-[1000px] flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/60 shadow-2xl shadow-emerald-200/20 backdrop-blur-xl lg:flex-row">
        {/* Brand side */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-emerald-500/90 via-green-500/90 to-teal-600/90 p-8 lg:w-[420px] lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              Petal & Note
            </Link>
            <div className="mt-20">
              <div className="mb-4 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium tracking-wide text-emerald-100 backdrop-blur-sm">
                Join 10,000+ Happy Gifters
              </div>
              <h2 className="text-3xl font-bold leading-tight text-white [text-wrap:balance]">
                Start your journey<br />
                <span className="text-emerald-100/90">of meaningful gifting.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-emerald-100/70">
                Join thousands who express love through thoughtfully crafted flower arrangements.
              </p>
            </div>
          </div>
          <div className="relative z-10 mt-12 space-y-3.5 border-t border-white/10 pt-6">
            {[
              { title: 'Custom Bouquets', desc: 'Design your own unique arrangement' },
              { title: 'Instant Gifts', desc: 'Pre-made for busy moments' },
              { title: 'Scheduled Delivery', desc: 'Plan ahead with pre-orders' },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-emerald-100/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form side */}
        <div className="flex flex-1 flex-col justify-center p-8 lg:p-12">
          <div className="mx-auto w-full max-w-sm">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
              <p className="mt-1.5 text-sm text-gray-500">Join us and start gifting</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                { key: 'name', icon: User, type: 'text', label: 'Full name', placeholder: 'John Doe', value: name, setter: setName },
                { key: 'email', icon: Mail, type: 'email', label: 'Email address', placeholder: 'you@example.com', value: email, setter: setEmail },
              ].map(({ key, icon: Icon, type, label, value, setter }) => (
                <div key={key} className="relative">
                  <div className={`flex items-center rounded-xl border bg-white/80 backdrop-blur-sm transition-all duration-300 ${focusedField === key ? 'border-emerald-300 shadow-lg shadow-emerald-100/50 ring-1 ring-emerald-200' : 'border-gray-200 hover:border-gray-300'}`}>
                    <div className="flex h-12 w-12 items-center justify-center">
                      <Icon className={`h-4 w-4 transition-colors duration-300 ${focusedField === key ? 'text-emerald-500' : 'text-gray-400'}`} />
                    </div>
                    <div className="relative flex-1 pr-3">
                      <input
                        type={type}
                        value={value}
                        onChange={(e) => setter(e.target.value)}
                        onFocus={() => setFocusedField(key)}
                        onBlur={() => setFocusedField(null)}
                        placeholder=" "
                        className="peer h-12 w-full border-none bg-transparent pt-2 text-sm text-gray-900 outline-none placeholder-transparent"
                      />
                      <label className={`pointer-events-none absolute left-0 text-sm transition-all duration-200 ${value || focusedField === key ? '-top-2 text-xs text-emerald-500' : 'top-3.5 text-gray-400'}`}>{label}</label>
                    </div>
                  </div>
                </div>
              ))}

              {/* Password */}
              <div className="relative">
                <div className={`flex items-center rounded-xl border bg-white/80 backdrop-blur-sm transition-all duration-300 ${focusedField === 'password' ? 'border-emerald-300 shadow-lg shadow-emerald-100/50 ring-1 ring-emerald-200' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex h-12 w-12 items-center justify-center">
                    <Lock className={`h-4 w-4 transition-colors duration-300 ${focusedField === 'password' ? 'text-emerald-500' : 'text-gray-400'}`} />
                  </div>
                  <div className="relative flex-1 pr-1">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      placeholder=" "
                      className="peer h-12 w-full border-none bg-transparent pt-2 text-sm text-gray-900 outline-none placeholder-transparent"
                    />
                    <label className={`pointer-events-none absolute left-0 text-sm transition-all duration-200 ${password || focusedField === 'password' ? '-top-2 text-xs text-emerald-500' : 'top-3.5 text-gray-400'}`}>Password</label>
                  </div>
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors" tabIndex={-1}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="relative">
                <div className={`flex items-center rounded-xl border bg-white/80 backdrop-blur-sm transition-all duration-300 ${focusedField === 'phone' ? 'border-emerald-300 shadow-lg shadow-emerald-100/50 ring-1 ring-emerald-200' : 'border-gray-200 hover:border-gray-300'}`}>
                  <div className="flex h-12 w-12 items-center justify-center">
                    <Phone className={`h-4 w-4 transition-colors duration-300 ${focusedField === 'phone' ? 'text-emerald-500' : 'text-gray-400'}`} />
                  </div>
                  <div className="relative flex-1 pr-3">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      placeholder=" "
                      className="peer h-12 w-full border-none bg-transparent pt-2 text-sm text-gray-900 outline-none placeholder-transparent"
                    />
                    <label className={`pointer-events-none absolute left-0 text-sm transition-all duration-200 ${phone || focusedField === 'phone' ? '-top-2 text-xs text-emerald-500' : 'top-3.5 text-gray-400'}`}>Phone (optional)</label>
                  </div>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 rounded-xl bg-red-50/80 border border-red-100 px-4 py-3 text-sm text-red-600 backdrop-blur-sm animate-fade-in">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-xs font-bold">!</span>
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                isDisabled={loading}
                className="relative h-12 w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-base font-medium text-white shadow-lg shadow-emerald-200/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-300/50 hover:scale-[1.02] active:scale-[0.98]"
                style={{ border: 'none' }}
              >
                {loading ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Creating account…</>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Create Account <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white/80 px-4 text-gray-400 backdrop-blur-sm">or continue with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-white/60 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md">
                <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button type="button" className="flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 bg-white/60 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-md">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
