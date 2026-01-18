
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Sparkles, Loader2, DollarSign, X, Image as ImageIcon, RefreshCw, PlusSquare, MapPin, Globe } from 'lucide-react';
import { Listing, UserProfile, NearbyPlace } from '../types';
import { generateDescription, suggestPrice, getMapLocation } from '../services/geminiService';

interface ListingFormProps {
  onSubmit: (listing: Omit<Listing, 'id' | 'createdAt'>) => void;
  currentUser: UserProfile | null;
  theme?: 'light' | 'dark';
}

const AMENITIES_OPTIONS = ['WiFi', 'AC', 'Attached Bath', 'Kitchen Access', 'Parking', 'Laundry', 'Cleaning Service', 'Security'];

const ListingForm: React.FC<ListingFormProps> = ({ onSubmit, currentUser, theme = 'light' }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    roomType: 'Single' as const,
    contactPhone: '',
    landlordName: currentUser?.name || '',
    imageUrl: '',
    amenities: [] as string[],
    mapUri: '',
    nearbyPlaces: [] as NearbyPlace[]
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuggestingPrice, setIsSuggestingPrice] = useState(false);
  const [isFetchingMap, setIsFetchingMap] = useState(false);
  const [priceSuggestion, setPriceSuggestion] = useState<{min: number, max: number, currency: string} | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleAiMapLocation = async () => {
    if (!formData.location) {
      alert("Please enter a location first!");
      return;
    }
    setIsFetchingMap(true);
    
    let lat, lng;
    try {
      const pos = await new Promise<GeolocationPosition>((res, rej) => navigator.geolocation.getCurrentPosition(res, rej));
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
    } catch (e) { console.debug("Geolocation skipped"); }

    const result = await getMapLocation(formData.location, lat, lng);
    if (result) {
      setFormData(prev => ({ 
        ...prev, 
        mapUri: result.mainUri,
        nearbyPlaces: result.nearby 
      }));
    }
    setIsFetchingMap(false);
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleAiDescription = async () => {
    if (!formData.title && !formData.location) {
      alert("Please enter a title or location first!");
      return;
    }
    setIsGenerating(true);
    const details = `${formData.title} in ${formData.location}. Type: ${formData.roomType}. Amenities: ${formData.amenities.join(', ')}`;
    const desc = await generateDescription(details, imagePreview || undefined);
    setFormData(prev => ({ ...prev, description: desc || '' }));
    setIsGenerating(false);
  };

  const handleAiPriceSuggestion = async () => {
    if (!formData.location) {
      alert("Please enter a location first!");
      return;
    }
    setIsSuggestingPrice(true);
    const suggestion = await suggestPrice(formData.location, formData.roomType);
    setPriceSuggestion(suggestion);
    setIsSuggestingPrice(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData(prev => ({ ...prev, imageUrl: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.location || !formData.price || !formData.contactPhone) {
      alert("Please fill in all mandatory fields");
      return;
    }
    
    onSubmit({
      ...formData,
      price: Number(formData.price)
    });
  };

  const inputClasses = `w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-colors ${
    theme === 'dark' ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
  }`;

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 p-6 md:p-8 rounded-3xl border shadow-xl transition-colors ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1 uppercase tracking-widest text-[10px]">Ad Title*</label>
            <input type="text" placeholder="e.g. Furnished Room in Gurgaon" className={inputClasses} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          
          <div className="relative">
            <label className="block text-sm font-bold text-slate-500 mb-1 uppercase tracking-widest text-[10px]">Location*</label>
            <div className="relative">
              <input type="text" placeholder="Area, City" className={`${inputClasses} pr-12`} value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
              <button 
                type="button" 
                onClick={handleAiMapLocation}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${formData.mapUri ? 'text-green-500' : 'text-indigo-500 hover:bg-indigo-50'}`}
                title="Get Maps Location"
              >
                {isFetchingMap ? <Loader2 className="w-5 h-5 animate-spin" /> : <Globe className="w-5 h-5" />}
              </button>
            </div>
            {formData.mapUri && (
              <p className="text-[9px] text-green-500 font-bold mt-1 uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Location Linked to Google Maps
              </p>
            )}
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-bold text-slate-500 mb-1 uppercase tracking-widest text-[10px]">Type</label>
              <select className={inputClasses} value={formData.roomType} onChange={e => setFormData({...formData, roomType: e.target.value as any})}>
                <option value="Single">Single</option>
                <option value="Shared">Shared</option>
                <option value="Full House">Full House</option>
              </select>
            </div>
            <div className="flex-1 relative">
              <label className="block text-sm font-bold text-slate-500 mb-1 uppercase tracking-widest text-[10px]">Monthly Rent*</label>
              <div className="relative">
                <input type="number" placeholder="Rs." className={inputClasses} value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                <button type="button" onClick={handleAiPriceSuggestion} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-600">
                  {isSuggestingPrice ? <Loader2 className="w-4 h-4 animate-spin" /> : <DollarSign className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1 uppercase tracking-widest text-[10px]">WhatsApp*</label>
            <input type="tel" placeholder="Mobile Number" className={inputClasses} value={formData.contactPhone} onChange={e => setFormData({...formData, contactPhone: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-500 mb-2 uppercase tracking-widest text-[10px]">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {AMENITIES_OPTIONS.map(amenity => (
                <button key={amenity} type="button" onClick={() => handleAmenityToggle(amenity)} className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${formData.amenities.includes(amenity) ? 'bg-indigo-600 text-white' : theme === 'dark' ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'}`}>{amenity}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest text-[10px]">Description*</label>
          <button type="button" onClick={handleAiDescription} disabled={isGenerating} className="flex items-center gap-2 text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
            {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />} AI Writer
          </button>
        </div>
        <textarea rows={4} className={inputClasses} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div onClick={() => fileInputRef.current?.click()} className={`md:w-1/3 h-32 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer overflow-hidden ${imagePreview ? 'border-indigo-400' : 'border-slate-300'}`}>
          {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" /> : <><Camera className="w-6 h-6 text-slate-400 mb-1" /><span className="text-[10px] font-bold text-slate-400 uppercase">Add Photo</span></>}
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
        </div>
        <button type="submit" className="flex-1 bg-indigo-600 text-white font-black text-lg rounded-3xl py-4 shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
          <PlusSquare className="w-6 h-6" /> Post Ad Now
        </button>
      </div>
    </form>
  );
};

export default ListingForm;
