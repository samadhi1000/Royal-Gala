export type EventCategory = 'all' | 'wedding' | 'gala' | 'corporate' | 'destination';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'wedding' | 'gala' | 'corporate' | 'destination';
  location: string;
  region: 'colombo' | 'bentota' | 'kandy' | 'galle' | 'nuwara-eliya';
  guests: number;
  imageUrl: string;
  galleryUrls: string[];
  description: string;
  highlights: string[];
  year: string;
}

export interface Venue {
  id: string;
  name: string;
  region: string;
  category: 'Beachfront' | 'Ballroom' | 'Tea Estate' | 'Heritage Fort' | 'Lakeside Sanctuary';
  capacity: number;
  imageUrl: string;
  rating: number;
  locationDetails: string;
  features: string[];
  priceTier: 'Luxury' | 'Ultra-Luxury' | 'Royal Reserve';
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventTitle: string;
  location: string;
  quote: string;
  rating: number;
  avatarUrl: string;
  year: string;
}

export interface DecorElement {
  id: string;
  name: string;
  category: 'stage' | 'seating' | 'floral' | 'lighting' | 'cultural';
  icon: string;
  width: number; // in grid units
  height: number;
  description: string;
}

export interface PlacedElement extends DecorElement {
  instanceId: string;
  x: number;
  y: number;
}

export interface ConciergeMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  estimatedGuests: number;
  preferredDate: string;
  preferredVenue: string;
  estimatedBudgetUSD: string;
  decorPreference: string;
  specialRequests: string;
}
