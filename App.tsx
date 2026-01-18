
import React, { useState, useEffect } from 'react';
import { Home, PlusSquare, User, Search, MapPin, Phone, MessageCircle, ArrowLeft, Building, Trash2, LogOut, CheckCircle, Shield, Settings, BarChart3, Users, ExternalLink, Moon, Sun, BookText, Globe, Navigation } from 'lucide-react';
import { Listing, View, UserProfile } from './types';
import ListingForm from './components/ListingForm';
import ListingCard from './components/ListingCard';
import LoginScreen from './components/LoginScreen';
import Footer from './components/Footer';
import ProfileView from './components/ProfileView';
import SettingsView from './components/SettingsView';

const INITIAL_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Bright Sunny Room in Gurgaon',
    description: 'A beautiful room with an attached bathroom and balcony. Perfect for working professionals.',
    price: 15000,
    location: 'Sushant Lok, Gurgaon',
    roomType: 'Single',
    amenities: ['WiFi', 'AC', 'Parking'],
    contactPhone: '9876543210',
    landlordName: 'Mkhan Malik',
    imageUrl: 'https://picsum.photos/seed/room1/800/600',
    mapUri: 'https://www.google.com/maps/search/?api=1&query=Sushant+Lok+Gurgaon',
    createdAt: Date.now() - 86400000
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [listings, setListings] = useState<Listing[]>([]);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedListings = localStorage.getItem('kirayedar_listings');
    const savedUser = localStorage.getItem('kirayedar_user');
    const savedTheme = localStorage.getItem('kirayedar_theme') as 'light' | 'dark';
    
    if (savedListings) setListings(JSON.parse(savedListings));
    else setListings(INITIAL_LISTINGS);
    
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.themePreference) setTheme(parsedUser.themePreference);
    }
    
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    if (listings.length > 0) localStorage.setItem('kirayedar_listings', JSON.stringify(listings));
    if (user) localStorage.setItem('kirayedar_user', JSON.stringify(user));
    else localStorage.removeItem('kirayedar_user');
    localStorage.setItem('kirayedar_theme', theme);
  }, [listings, user, theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (user) setUser({ ...user, themePreference: newTheme });
  };

  const handleLogin = (profile: UserProfile) => {
    setUser(profile);
    if (profile.themePreference) setTheme(profile.themePreference);
    setView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      if (updates.themePreference) setTheme(updates.themePreference);
    }
  };

  const addListing = (newListing: Omit<Listing, 'id' | 'createdAt'>) => {
    const listing: Listing = {
      ...newListing,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    setListings([listing, ...listings]);
    setView('home');
  };

  const deleteListing = (id: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      setListings(listings.filter(l => l.id !== id));
    }
  };

  const filteredListings = listings.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navigateWithAuth = (targetView: View) => {
    if (!user && (targetView === 'post' || targetView === 'my-listings' || targetView === 'admin' || targetView === 'profile' || targetView === 'settings')) {
      setView('login');
    } else {
      setView(targetView);
    }
  };

  if (view === 'login') return <LoginScreen onLogin={handleLogin} onBack={() => setView('home')} />;

  const themeClasses = theme === 'dark' ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900';

  return (
    <div className={`min-h-screen pb-24 md:pb-0 md:pt-16 flex flex-col transition-colors duration-300 ${themeClasses}`}>
      <header className={`fixed top-0 left-0 right-0 border-b z-50 px-4 py-3 md:px-8 backdrop-blur-md transition-colors ${theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg"><Building className="text-white w-5 h-5" /></div>
            <h1 className={`text-xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Kirayedar</h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className={`p-2 rounded-full ${theme === 'dark' ? 'text-yellow-400' : 'text-slate-500'}`}>{theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
            <div className="hidden md:flex items-center gap-6 mr-6">
              <button onClick={() => setView('home')} className={`font-bold text-sm uppercase tracking-wider ${view === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}>Browse</button>
              <button onClick={() => navigateWithAuth('post')} className={`font-bold text-sm uppercase tracking-wider ${view === 'post' ? 'text-indigo-600' : 'text-slate-400'}`}>Post Room</button>
              <button onClick={() => navigateWithAuth('my-listings')} className={`font-bold text-sm uppercase tracking-wider ${view === 'my-listings' ? 'text-indigo-600' : 'text-slate-400'}`}>My Ads</button>
            </div>
            {user ? (
              <div className="flex items-center gap-3 border-l pl-4">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('profile')}>
                  <div className="hidden sm:block text-right"><p className="text-xs font-bold">{user.name}</p></div>
                  <img src={user.avatar} className="w-9 h-9 rounded-full border-2 border-indigo-100" />
                </div>
                <button onClick={() => setView('settings')} className="p-1.5 text-slate-400 hover:text-indigo-600"><Settings className="w-5 h-5" /></button>
                <button onClick={handleLogout} className="p-1.5 text-slate-400 hover:text-red-500"><LogOut className="w-5 h-5" /></button>
              </div>
            ) : <button onClick={() => setView('login')} className="bg-indigo-600 text-white text-xs font-bold px-6 py-2.5 rounded-full">Sign In</button>}
          </div>
        </div>
      </header>

      <div className="flex-grow">
        <main className="max-w-7xl mx-auto px-4 py-8">
          {view === 'home' && (
            <div>
              <div className="mb-10 text-center md:text-left">
                <h2 className="text-4xl font-extrabold mb-3">Direct Room Rentals</h2>
                <div className="relative mt-8 max-w-3xl">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                  <input type="text" placeholder="Search area or city..." className={`w-full border rounded-3xl py-5 pl-14 pr-6 text-lg outline-none ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'}`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredListings.map(listing => <ListingCard key={listing.id} listing={listing} theme={theme} onClick={() => { setSelectedListing(listing); setView('details'); }} />)}
              </div>
            </div>
          )}

          {view === 'details' && selectedListing && (
            <div className="max-w-4xl mx-auto">
              <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 mb-6 font-bold uppercase text-xs"><ArrowLeft className="w-4 h-4" /> Back to Search</button>
              <div className={`rounded-[3rem] overflow-hidden shadow-2xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                <div className="relative h-[25rem]"><img src={selectedListing.imageUrl} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div></div>
                <div className={`p-8 md:p-12 -mt-20 relative rounded-t-[3rem] ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'}`}>
                  <div className="flex flex-wrap justify-between items-start gap-6 mb-10">
                    <div>
                      <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase rounded-full mb-4 tracking-widest">{selectedListing.roomType}</span>
                      <h1 className="text-4xl font-black">{selectedListing.title}</h1>
                      <p className="flex items-center gap-2 text-slate-500 mt-4 text-lg"><MapPin className="w-5 h-5 text-indigo-500" /> {selectedListing.location}</p>
                    </div>
                    <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white">
                      <p className="text-4xl font-black">₹ {selectedListing.price.toLocaleString()}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest mt-1">per month</p>
                    </div>
                  </div>

                  {/* Neighborhood & Maps Section */}
                  <div className={`mb-12 p-8 rounded-[2.5rem] border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                      <div>
                        <h3 className="text-2xl font-black mb-1">Neighborhood Info</h3>
                        <p className="text-slate-500 text-sm">AI discovered local map links and nearby points.</p>
                      </div>
                      <a href={selectedListing.mapUri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedListing.location)}`} target="_blank" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 shadow-lg shadow-indigo-100 transition-all hover:-translate-y-1">
                        <Navigation className="w-5 h-5" /> View on Google Maps
                      </a>
                    </div>
                    
                    {selectedListing.nearbyPlaces && selectedListing.nearbyPlaces.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {selectedListing.nearbyPlaces.map((place, idx) => (
                          <a key={idx} href={place.uri} target="_blank" className={`p-4 rounded-2xl border flex items-center gap-3 transition-all hover:border-indigo-500 ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
                            <MapPin className="w-4 h-4 text-red-500" />
                            <span className="text-xs font-bold line-clamp-1">{place.title}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                      <div className="space-y-10">
                        <div><h3 className="text-2xl font-black mb-4">About this room</h3><p className="text-lg leading-relaxed">{selectedListing.description}</p></div>
                        <div><h3 className="text-2xl font-black mb-4">Amenities</h3><div className="flex flex-wrap gap-3">{selectedListing.amenities.map(item => <span key={item} className={`px-6 py-3 rounded-2xl text-sm font-bold border ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>{item}</span>)}</div></div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className={`p-8 rounded-[2.5rem] border sticky top-24 ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                        <h3 className="text-xl font-black mb-6 text-center">Contact Owner</h3>
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white font-black text-xl">{selectedListing.landlordName[0]}</div>
                          <div><p className="font-black text-lg">{selectedListing.landlordName}</p><div className="text-[10px] text-green-600 font-black uppercase"><CheckCircle className="w-3 h-3 inline" /> Verified</div></div>
                        </div>
                        <div className="space-y-4">
                          <a href={`https://wa.me/${selectedListing.contactPhone.replace(/[^0-9]/g, '')}`} target="_blank" className="flex items-center justify-center gap-3 w-full py-5 bg-[#25D366] text-white font-black rounded-2xl shadow-xl"><MessageCircle className="w-6 h-6" /> WhatsApp</a>
                          <a href={`tel:${selectedListing.contactPhone}`} className="flex items-center justify-center gap-3 w-full py-5 border-2 border-indigo-600 text-indigo-600 font-black rounded-2xl">Call Now</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'post' && (
            <div className="max-w-2xl mx-auto">
              <button onClick={() => setView('home')} className="flex items-center gap-2 text-slate-600 mb-6 font-bold uppercase text-xs tracking-widest"><ArrowLeft className="w-4 h-4" /> Back</button>
              <h2 className="text-3xl font-black mb-8">Post Room Ad</h2>
              <ListingForm onSubmit={addListing} currentUser={user} theme={theme} />
            </div>
          )}

          {view === 'profile' && user && <ProfileView user={user} onUpdate={updateProfile} theme={theme} onBack={() => setView('home')} />}
          {view === 'settings' && user && <SettingsView user={user} onUpdate={updateProfile} theme={theme} onBack={() => setView('home')} />}
        </main>
      </div>
      <Footer onNavigate={setView} theme={theme} />
    </div>
  );
};

export default App;
