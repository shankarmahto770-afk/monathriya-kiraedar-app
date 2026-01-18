
import React, { useRef } from 'react';
import { ArrowLeft, Camera, Image as ImageIcon, User, Mail, Shield, CheckCircle, Phone } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile;
  onUpdate: (updates: Partial<UserProfile>) => void;
  theme: 'light' | 'dark';
  onBack: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdate, theme, onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button 
        onClick={onBack} 
        className={`flex items-center gap-2 mb-8 font-bold uppercase text-xs tracking-widest transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-indigo-600'}`}
      >
        <ArrowLeft className="w-4 h-4" /> Back to listings
      </button>

      <div className={`rounded-[3rem] p-8 md:p-12 shadow-2xl border transition-colors ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
        <div className="flex flex-col items-center mb-12">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-indigo-600 p-1 bg-white overflow-hidden">
              <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="Avatar" />
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-110"
              title="Change Profile Picture"
            >
              <Camera className="w-5 h-5" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange}
            />
          </div>
          <h2 className={`mt-6 text-3xl font-black ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{user.name}</h2>
          <div className="mt-2 flex items-center gap-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-[10px] font-black uppercase rounded-full tracking-widest">{user.role}</span>
            <span className="flex items-center gap-1 text-[10px] text-green-600 font-black uppercase tracking-widest"><CheckCircle className="w-3 h-3" /> Verified Account</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Mail className="w-3 h-3" /> Email Address
            </label>
            <p className={`font-bold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`}>{user.email}</p>
          </div>

          <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Phone className="w-3 h-3" /> Mobile Number
            </label>
            <p className={`font-bold ${theme === 'dark' ? 'text-slate-200' : 'text-slate-700'}`}>+91 {user.phone || 'Not provided'}</p>
          </div>
          
          <div className={`p-6 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Shield className="w-3 h-3" /> Account Status
            </label>
            <p className={`font-bold text-green-500`}>Active & Healthy</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-700 flex justify-center">
          <p className="text-slate-500 text-xs font-medium text-center max-w-sm">
            This information is private and only used to manage your Kirayedar account. Your name and phone number will be shown on your room listings to help tenants reach you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
