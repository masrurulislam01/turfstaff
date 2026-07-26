import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Lock, 
  Mail, 
  KeyRound, 
  Crown, 
  Terminal, 
  Shield, 
  UserPlus, 
  ArrowRight, 
  AlertCircle,
  Phone,
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import { StaffRole } from '../types';
import { RecaptchaVerifier, ConfirmationResult } from '../firebase';

export const LoginView: React.FC = () => {
  const { login, loginWithGoogle, sendPhoneCode, verifyPhoneCode, register, demoLogin, loading } = useAuth();
  
  type AuthMethod = 'email' | 'google' | 'phone';
  const [authMethod, setAuthMethod] = useState<AuthMethod>('email');
  const [isRegistering, setIsRegistering] = useState(false);

  // Email Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<StaffRole>('admin');
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  
  // Phone Form State
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Setup reCAPTCHA verifier for Phone Auth
  useEffect(() => {
    if (authMethod === 'phone' && !(window as any).recaptchaVerifier) {
      try {
        (window as any).recaptchaVerifier = new RecaptchaVerifier(
          (window as any).auth || undefined,
          'recaptcha-container',
          {
            size: 'invisible',
            callback: () => {
              // reCAPTCHA solved
            }
          }
        );
      } catch (err) {
        console.warn('reCAPTCHA init error:', err);
      }
    }
  }, [authMethod]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (authMethod === 'email') {
        if (isRegistering) {
          if (!email || !password || !displayName) {
            throw new Error('Please fill in all required fields');
          }
          await register(email, password, displayName, role, title, department);
        } else {
          if (!email || !password) {
            throw new Error('Please enter your email and password');
          }
          await login(email, password);
        }
      } else if (authMethod === 'phone') {
        if (!confirmationResult) {
          if (!phoneNumber) throw new Error('Please enter a valid phone number (+1...)');
          
          let verifier = (window as any).recaptchaVerifier;
          if (!verifier) {
            verifier = new RecaptchaVerifier((window as any).auth, 'recaptcha-container', { size: 'invisible' });
            (window as any).recaptchaVerifier = verifier;
          }
          const result = await sendPhoneCode(phoneNumber, verifier);
          setConfirmationResult(result);
        } else {
          if (!smsCode) throw new Error('Please enter the verification code sent to your phone');
          await verifyPhoneCode(confirmationResult, smsCode);
        }
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.message || 'Authentication failed. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error('Google sign-in error:', err);
      setError(err.message || 'Google sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickLogin = async (selectedRole: StaffRole) => {
    setError(null);
    setSubmitting(true);
    try {
      await demoLogin(selectedRole);
    } catch (err: any) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] text-[#1b1c1c] flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#e4e2e1] rounded-2xl shadow-xl overflow-hidden relative z-10">
        
        {/* Left Brand Side */}
        <div className="lg:col-span-5 bg-[#FAF9F6] p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#e4e2e1]">
          
          <div>
            {/* Logo Mark */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#336942] text-white font-serif font-bold flex items-center justify-center text-xl shadow-xs">
                K
              </div>
              <h1 className="font-serif text-xl font-bold text-[#1b1c1c]">
                Kinetic Meadow
              </h1>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#1b1c1c] mb-3">
              Admin Control Center
            </h2>

            <p className="text-[#414941] text-xs sm:text-sm leading-relaxed mb-8 font-sans">
              Operational control center for platform staff, turf venue approvals, booking audit, and commission management.
            </p>

            {/* Quick Access Role Personas */}
            <div className="space-y-2.5 mb-8">
              <p className="text-[10px] uppercase tracking-widest text-[#414941] font-bold mb-3">
                Instant Staff Demo Switching
              </p>

              {/* Admin Persona */}
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                disabled={submitting || loading}
                className="w-full text-left p-3 border border-[#e4e2e1] hover:border-[#336942] bg-white hover:bg-[#336942]/5 transition-all rounded-xl group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#336942]/10 text-[#336942] rounded-lg">
                    <Shield size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1b1c1c] group-hover:text-[#336942]">
                      Admin Operations
                    </p>
                    <p className="text-[10px] text-[#414941]">
                      Elena Rostova • Turf & Booking Audit
                    </p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-[#414941] group-hover:text-[#336942] group-hover:translate-x-1 transition-all" />
              </button>

              {/* Founder Persona */}
              <button
                type="button"
                onClick={() => handleQuickLogin('founder')}
                disabled={submitting || loading}
                className="w-full text-left p-3 border border-[#e4e2e1] hover:border-[#c5a059] bg-white hover:bg-[#c5a059]/5 transition-all rounded-xl group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#c5a059]/10 text-[#c5a059] rounded-lg">
                    <Crown size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1b1c1c] group-hover:text-[#c5a059]">
                      Founder & CEO
                    </p>
                    <p className="text-[10px] text-[#414941]">
                      Sarah Vance • Executive & Revenue
                    </p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-[#414941] group-hover:text-[#c5a059] group-hover:translate-x-1 transition-all" />
              </button>

              {/* CTO Persona */}
              <button
                type="button"
                onClick={() => handleQuickLogin('cto')}
                disabled={submitting || loading}
                className="w-full text-left p-3 border border-[#e4e2e1] hover:border-[#296483] bg-white hover:bg-[#296483]/5 transition-all rounded-xl group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#296483]/10 text-[#296483] rounded-lg">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1b1c1c] group-hover:text-[#296483]">
                      Super Admin (CTO)
                    </p>
                    <p className="text-[10px] text-[#414941]">
                      Alex Chen • Infrastructure Telemetry
                    </p>
                  </div>
                </div>
                <ArrowRight size={14} className="text-[#414941] group-hover:text-[#296483] group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e4e2e1] text-[10px] text-[#414941] flex items-center justify-between font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-[#336942]">
              <span className="w-2 h-2 rounded-full bg-[#336942] animate-pulse"></span>
              Firebase Engine Operational
            </span>
            <span>RBAC Protected</span>
          </div>

        </div>

        {/* Right Form Side */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-white">
          
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#1b1c1c]">
                {authMethod === 'google' ? 'Google Sign-In' : authMethod === 'phone' ? 'SMS Phone Verification' : isRegistering ? 'Register Staff Account' : 'Staff Member Sign In'}
              </h2>
              <p className="text-xs text-[#414941] mt-1">
                {authMethod === 'google' ? 'Authenticate via corporate Google account.' : authMethod === 'phone' ? 'Enter phone number for SMS code.' : isRegistering ? 'Provision credentials for a new team member.' : 'Enter corporate email address and security password.'}
              </p>
            </div>

            {authMethod === 'email' && (
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError(null);
                }}
                className="self-start sm:self-auto px-3 py-1.5 border border-[#e4e2e1] hover:border-[#336942] bg-[#FAF9F6] text-[#336942] text-xs font-bold tracking-wider uppercase transition-all rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                {isRegistering ? (
                  <>
                    <Lock size={12} /> Sign In
                  </>
                ) : (
                  <>
                    <UserPlus size={12} /> Register
                  </>
                )}
              </button>
            )}
          </div>

          {/* Authentication Method Tabs */}
          <div className="grid grid-cols-3 gap-1 bg-[#f6f3f2] border border-[#e4e2e1] p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => { setAuthMethod('email'); setError(null); }}
              className={`py-2 px-2 text-center font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 rounded-lg cursor-pointer ${
                authMethod === 'email'
                  ? 'bg-white text-[#336942] shadow-xs'
                  : 'text-[#414941] hover:text-[#1b1c1c]'
              }`}
            >
              <Mail size={13} />
              <span>Email</span>
            </button>

            <button
              type="button"
              onClick={() => { setAuthMethod('google'); setError(null); }}
              className={`py-2 px-2 text-center font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 rounded-lg cursor-pointer ${
                authMethod === 'google'
                  ? 'bg-white text-[#336942] shadow-xs'
                  : 'text-[#414941] hover:text-[#1b1c1c]'
              }`}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => { setAuthMethod('phone'); setError(null); }}
              className={`py-2 px-2 text-center font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 rounded-lg cursor-pointer ${
                authMethod === 'phone'
                  ? 'bg-white text-[#336942] shadow-xs'
                  : 'text-[#414941] hover:text-[#1b1c1c]'
              }`}
            >
              <Smartphone size={13} />
              <span>Phone</span>
            </button>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-[#9e4225]/10 border border-[#9e4225]/30 text-[#9e4225] text-xs flex items-start gap-2.5 rounded-xl">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {/* Invisible reCAPTCHA container for Phone Auth */}
          <div id="recaptcha-container"></div>

          {/* EMAIL AUTH METHOD FORM */}
          {authMethod === 'email' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {isRegistering && (
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Jordan Miller"
                    className="w-full bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] p-3 text-xs text-[#1b1c1c] outline-none rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                  Corporate Email *
                </label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-3.5 text-[#414941]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@kineticmeadow.com"
                    className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] outline-none rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                  Security Password *
                </label>
                <div className="relative">
                  <KeyRound size={14} className="absolute left-3.5 top-3.5 text-[#414941]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] outline-none rounded-xl"
                  />
                </div>
              </div>

              {isRegistering && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                        Staff Role *
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as StaffRole)}
                        className="w-full p-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] font-bold outline-none rounded-xl"
                      >
                        <option value="admin">Admin Operations</option>
                        <option value="founder">Founder & CEO</option>
                        <option value="cto">Super Admin (CTO)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                        Department
                      </label>
                      <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        placeholder="Operations & Auditing"
                        className="w-full p-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] outline-none rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                      Job Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Senior Turf Manager"
                      className="w-full p-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] outline-none rounded-xl"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={submitting || loading}
                className="w-full mt-4 py-3.5 px-4 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                {submitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>{isRegistering ? 'Register Account' : 'Sign In'}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* GOOGLE SIGN IN METHOD */}
          {authMethod === 'google' && (
            <div className="space-y-4 py-4">
              <p className="text-xs text-[#414941] leading-relaxed">
                Click below to sign in with your corporate Google identity using Firebase popup.
              </p>
              
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={submitting || loading}
                className="w-full py-3.5 px-4 bg-[#FAF9F6] border border-[#e4e2e1] hover:border-[#336942] text-[#1b1c1c] font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xs"
              >
                {submitting ? (
                  <div className="w-4 h-4 border-2 border-[#1b1c1c]/30 border-t-[#1b1c1c] rounded-full animate-spin"></div>
                ) : (
                  <>
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.7 0 3.99 2.47 2.18 6.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    </svg>
                    <span>Sign In with Google</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* PHONE AUTH METHOD FORM */}
          {authMethod === 'phone' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {!confirmationResult ? (
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                    Mobile Phone Number (E.164 format) *
                  </label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3.5 top-3.5 text-[#414941]" />
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 555 123 4567"
                      className="w-full pl-10 pr-4 py-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-xs text-[#1b1c1c] outline-none rounded-xl"
                    />
                  </div>
                  <p className="text-[10px] text-[#414941] mt-1">
                    Include country code prefix (e.g. +1 for US/Canada).
                  </p>
                </div>
              ) : (
                <div>
                  <div className="p-3 bg-[#336942]/10 border border-[#336942]/30 text-[#336942] text-xs rounded-xl mb-3 flex items-center gap-2">
                    <CheckCircle2 size={14} /> SMS Verification code sent to {phoneNumber}
                  </div>
                  <label className="block text-[10px] font-bold uppercase text-[#414941] mb-1">
                    6-Digit SMS Security Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={smsCode}
                    onChange={(e) => setSmsCode(e.target.value)}
                    placeholder="123456"
                    maxLength={6}
                    className="w-full p-3 bg-[#f6f3f2] border border-[#e4e2e1] focus:border-[#336942] text-center text-sm font-mono text-[#1b1c1c] outline-none rounded-xl"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || loading}
                className="w-full mt-4 py-3.5 px-4 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                {submitting ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>{!confirmationResult ? 'Send Verification Code' : 'Verify & Enter Portal'}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>

              {confirmationResult && (
                <button
                  type="button"
                  onClick={() => { setConfirmationResult(null); setSmsCode(''); }}
                  className="w-full text-center text-xs text-[#414941] hover:text-[#1b1c1c] underline pt-2 cursor-pointer"
                >
                  Resend SMS or change phone number
                </button>
              )}
            </form>
          )}

          <div className="mt-8 pt-4 border-t border-[#e4e2e1] flex justify-between text-xs text-[#414941]">
            <span>Kinetic Meadow Platform</span>
            <span>Security Protocol v4.2</span>
          </div>

        </div>

      </div>
    </div>
  );
};
