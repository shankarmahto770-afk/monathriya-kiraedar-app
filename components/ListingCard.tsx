
import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { Listing } from '../types';

interface ListingCardProps {
  listing: Listing;
  theme: 'light' | 'dark';
  onClick: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, theme, onClick }) => {
  const cardClasses = theme === 'dark' 
    ? 'bg-slate-800 border-slate-700 hover:border-indigo-500 shadow-slate-900/50' 
    : 'bg-white border-slate-200 hover:border-indigo-300 shadow-slate-100/50';

  const textPrimary = theme === 'dark' ? 'text-white' : 'text-slate-900';

  return (
    <div 
      className={`rounded-2xl overflow-hidden border transition-all group cursor-pointer shadow-xl ${cardClasses}`}
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={listing.imageUrl} 
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-indigo-600 font-bold text-sm shadow-sm">
          ₹ {listing.price.toLocaleString()}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${theme === 'dark' ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
            {listing.roomType}
          </span>
        </div>
        <h3 className={`font-bold text-lg line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors ${textPrimary}`}>
          {listing.title}
        </h3>
        <p className="text-slate-500 text-sm flex items-center gap-1 mb-3">
          <MapPin className="w-3.5 h-3.5" /> {listing.location}
        </p>
        <div className={`flex items-center justify-between pt-3 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-slate-50'}`}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">{listing.landlordName[0]}</span>
            </div>
            <span className="text-xs font-medium text-slate-500">{listing.landlordName}</span>
          </div>
          <div className="flex items-center gap-1 text-indigo-600 font-bold text-xs uppercase tracking-widest">
            Details
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
