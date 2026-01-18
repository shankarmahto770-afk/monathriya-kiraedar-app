
export interface NearbyPlace {
  title: string;
  uri: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  avatar: string;
  role: 'user' | 'admin';
  notes?: string;
  themePreference?: 'light' | 'dark';
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  roomType: 'Single' | 'Shared' | 'Full House';
  amenities: string[];
  contactPhone: string;
  landlordName: string;
  imageUrl: string;
  mapUri?: string;
  nearbyPlaces?: NearbyPlace[];
  createdAt: number;
}

export type View = 'home' | 'post' | 'my-listings' | 'details' | 'login' | 'profile' | 'admin' | 'settings';
