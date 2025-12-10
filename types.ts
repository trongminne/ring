export enum RingColor {
  GOLD = 'Gold',
  SILVER = 'Silver',
  BLACK = 'Black',
  ROSE_GOLD = 'Rose Gold',
  BLUE = 'Blue'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string; // In a real app, these would point to the uploaded assets
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}