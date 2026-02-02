export interface Order {
  id: string;
  customerName: string;
  weight: number;
  total: number;
  processingRate: number;
  phoneNumber: string;
  date: string;
  status: string;
}

export type TabType = 'home' | 'new' | 'history' | 'analytics';