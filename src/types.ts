export interface MedicineStockItem {
  id: string;
  name: string;
  brand: string;
  mrp: number;
  availableQty: number;
  expiry: string;
  status: 'Available' | 'Limited Stock' | 'Out of Stock';
  category: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  isVerified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'store' | 'medicines' | 'products' | 'equipment';
  imageUrl: string;
  description: string;
}
