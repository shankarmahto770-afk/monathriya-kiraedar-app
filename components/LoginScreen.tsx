
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Building, Loader2, Mail, Lock, Eye, EyeOff, ShieldCheck, KeyRound, CheckCircle2, User, UserPlus, ShieldAlert, Phone } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginScreenProps {
  onLogin: (user: UserProfile) => void;
  onBack: () => void;
}

type LoginMode = 'login' | 'forgot' | 'signup';

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onBack }) => {
  const [mode, setMode] = useState<LoginMode>('login');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Helper to get registered users from localStorage
  const getRegisteredUsers = () => {
    const users = localStorage.getItem('kirayedar_registered_accounts');
    return users ? JSON.parse(users) : [];
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email');
      return;
    }
    
    setLoading(true);
    setError('');
    
    const users = getRegisteredUsers();
    const userExists = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

    setTimeout(() => {
      if (userExists || email.toLowerCase() === 'admin@kirayedar.com') {
        setResetSent(true);
      } else {
        setError('No account found with this email');
      }
      setLoading(false);
    }, 1500);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }
    
    setLoading(true);
    setError('');
    
    // Check local database
    const users = getRegisteredUsers();
    const foundUser = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
    const isAdmin = email.toLowerCase() === 'admin@kirayedar.com' && password === 'admin123';

    setTimeout(() => {
      if (isAdmin) {
        onLogin({
          name: "System Admin",
          email: email,
          phone: "8607442912",
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=admin`,
          role: 'admin'
        });
      } else if (foundUser) {
        if (foundUser.password === password) {
          onLogin({
            name: foundUser.name,
            email: foundUser.email,
            phone: foundUser.phone,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${foundUser.name}`,
            role: 'user'
          });
        } else {
          setError('Incorrect password. Please try again.');
        }
      } else {
        setError('No account found. Please sign up first.');
      }
      setLoading(false);
    }, 1500);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword || !phone) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    setLoading(true);
    setError('');
    
    const users = getRegisteredUsers();
    const alreadyExists = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

    setTimeout(() => {
      if (alreadyExists || email.toLowerCase() === 'admin@kirayedar.com') {
        setError('An account with this email already exists.');
        setLoading(false);
        return;
      }

      // Save new user
      const newUser = { name, email, password, phone };
      localStorage.setItem('kirayedar_registered_accounts', JSON.stringify([...users, newUser]));

      onLogin({
        name: name,
        email: email,
        phone: phone,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
        role: 'user'
      });
      setLoading(false);
    }, 2000);
  };

  const resetForm = () => {
    setError('');
    setResetSent(false);
    setLoading(false);
  };

  if (mode === 'forgot') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <button onClick={() => { setMode('login'); resetForm(); }} className="flex items-center gap-2 text-slate-500 mb-6 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Login
          </button>
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100 p-8 md:p-10 border border-slate-100">
            {resetSent ? (
              <div className="text-center py-4">
                <CheckCircle2 className="text-green-600 w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Check your Email</h2>
                <p className="text-slate-500 mb-8">Link sent to <span className="font-bold text-slate-900">{email}</span></p>
                <button onClick={() => setMode('login')} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-extrabold shadow-lg">Return to Login</button>
              </div>
            ) : (
              <>
                <KeyRound className="text-indigo-600 w-10 h-10 mx-auto mb-6" />
                <h1 className="text-2xl font-extrabold text-center text-slate-900 mb-2">Reset Password</h1>
                <form onSubmit={handleResetPassword} className="space-y-6">
                  <input type="email" placeholder="Gmail Address" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}
                  <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-extrabold shadow-lg flex items-center justify-center">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Link"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 mb-6 hover:text-slate-900 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </button>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-slate-100 p-8 md:p-10">
          <div className="flex justify-center mb-6">
            <div className="bg-indigo-600 p-4 rounded-2xl shadow-lg">
              {mode === 'signup' ? <UserPlus className="text-white w-8 h-8" /> : <Building className="text-white w-8 h-8" />}
            </div>
          </div>

          <h1 className="text-2xl font-extrabold text-center text-slate-900 mb-2">
            {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-center text-slate-500 mb-8 text-sm">
            {mode === 'signup' ? 'Join the community' : 'Manage your listings'}
          </p>

          <form onSubmit={mode === 'signup' ? handleSignUp : handleEmailLogin} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" placeholder="Full Name" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" placeholder="Mobile Number" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
              </>
            )}
            
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="email" placeholder="Gmail Address" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type={showPassword ? "text" : "password"} placeholder="Password" className="w-full pl-12 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {mode === 'signup' && (
              <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
            )}

            {error && <div className="flex items-center gap-2 text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <p className="text-xs font-bold">{error}</p>
            </div>}

            <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-extrabold text-lg shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (mode === 'signup' ? "Create Account" : "Login")}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-4 text-center">
              <button onClick={() => setMode('forgot')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase">Forgot Password?</button>
            </div>
          )}

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest"><span className="bg-white px-4 text-slate-400">or</span></div>
          </div>

          <p className="text-center text-sm text-slate-500">
            {mode === 'signup' ? "Already have an account?" : "Don't have an account?"}{' '}
            <button onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); resetForm(); }} className="text-indigo-600 font-bold hover:underline">
              {mode === 'signup' ? 'Login' : 'Sign Up'}
            </button>
          </p>
          
          <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            Direct & Secure Connection
          </div>
          
          <div className="mt-4 p-3 bg-slate-50 rounded-xl text-[9px] text-slate-400 text-center space-y-1">
            <p>DEMO ADMIN: admin@kirayedar.com / admin123</p>
            <p>New users must Sign Up to browse or post.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
