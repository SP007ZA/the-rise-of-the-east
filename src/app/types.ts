/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'guest' | 'member' | 'admin';
  membershipType?: 'monthly' | 'annual' | 'none';
  membershipExpiry?: string;
  avatar?: string;
  createdAt: string;
}

export interface Artist {
  id: string;
  name: string;
  role: string; // DJ, Producer, Visual Artist, etc.
  bio: string;
  image: string;
  instagram?: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  activity: string;
  description?: string;
}

export interface TicketType {
  id: string;
  name: string; // General, VIP, Member Priority, etc.
  price: number;
  description: string;
  available: number;
  maxCapacity: number;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  detailedDescription?: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  mapsUrl: string;
  mapsCoordinates?: { lat: number; lng: number };
  image: string;
  bannerImage?: string;
  artists: Artist[];
  schedules: ScheduleItem[];
  ticketTypes: TicketType[];
  faqs: { question: string; answer: string }[];
  featured: boolean;
  status: 'upcoming' | 'past' | 'cancelled';
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  coverImage: string;
  media: MediaItem[];
}

export interface ProductVariant {
  id: string;
  name: string; // Size, Color, etc. (e.g. "S", "M", "L", "Black", "White")
  priceOffset: number; // additional price (e.g. 0)
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  detailedDescription?: string;
  price: number;
  images: string[];
  variants: ProductVariant[];
  collections: string[]; // "new-releases", "best-sellers", "event-merchandise", etc.
  featured: boolean;
  stock: number;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface JournalPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  coverImage: string;
  tags: string[];
}

export interface OrderItem {
  id: string;
  productId?: string;
  productName: string;
  variantName?: string;
  eventId?: string;
  ticketTypeName?: string;
  quantity: number;
  price: number;
  type: 'ticket' | 'merchandise';
}

export interface Order {
  id: string;
  userId?: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'delivered';
  paymentMethod: string;
  shippingAddress?: string;
  qrCodeUrl?: string; // QR ticket confirmation string
  createdAt: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
}

export interface HomepageSection {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
}

export interface SystemSettings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  currency: string;
  enableTicketSales: boolean;
  maintenanceMode: boolean;
}
