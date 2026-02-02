import { Order, TabType } from './index';

export interface OrderFormProps {
  customerName: string;
  setCustomerName: (text: string) => void;
  phoneNumber: string;
  setPhoneNumber: (text: string) => void;
  weight: string;
  setWeight: (text: string) => void;
  processingRate: number;
  setProcessingRate: (rate: number) => void;
  calculateTotal: () => number;
  handleSubmitOrder: () => void;
}

export interface OrderHistoryProps {
  orders: Order[];
  onOrderPress: (order: Order) => void;
}

export interface AnalyticsDashboardProps {
  orders: Order[];
}

export interface HomeDashboardProps {
  orders: Order[];
}

export interface ReceiptModalProps {
  visible: boolean;
  order: Order | null;
  onClose: () => void;
  onShare: () => void;
}

export interface BottomNavigationProps {
  activeTab: TabType;
  onTabPress: (tab: TabType) => void;
}