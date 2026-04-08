export interface Deal {
  id: string;
  title: string;
  description: string;
  image: string;
  currentPrice: number;
  originalPrice: number;
  discount: number;
  store: 'Amazon' | 'Flipkart' | 'Myntra' | 'Ajio';
  storeLogo: string;
  category: string;
  isHot: boolean;
  timeLeft?: string;
  timestamp: string;
  affiliateUrl: string;
  postToTelegram?: boolean;
  clicks?: number;
}

export interface Order {
  id: string;
  product: string;
  customer: string;
  price: number;
  status: 'Delivered' | 'Shipped' | 'Pending';
  image: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  image: string;
  link: string;
}
