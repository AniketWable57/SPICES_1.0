import { Order } from '../types';

export const calculateTotal = (weight: string, rate: number): number => {
  const weightNum = parseFloat(weight) || 0;
  return weightNum * rate;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const createWhatsAppMessage = (order: Order): string => {
  return `*ĀhāraAnanda - Spice Processing Receipt* 🪔🌿

🌸 *Blessings of Flavor & Prosperity* 🌸

👤 *Customer:* ${order.customerName}
📞 *Phone:* ${order.phoneNumber}
📦 *Total Weight:* ${order.weight} Kg
💰 *Processing Charges:* ₹${order.total} (at ₹${order.processingRate}/kg)
📅 *Date:* ${formatDate(order.date)}
✅ *Status:* ${order.status}

─────────────────
🪷 *सुगंधित • स्वस्थ • संपन्न*
*Aromatic • Healthy • Prosperous*
─────────────────

🙏 *Heartfelt Gratitude!*
Thank you for entrusting us with your spices. 
May our traditional processing bring joy to every meal!

✨ *Your receipt confirms:*
• 100% Traditional Methods
• Hygienic Processing
• Premium Quality Assurance

📞 *Contact:* [9561283227  /  8308026653]
📍 *Location:* [karkhel, Baramati.]

_Receipt ID: AA${order.id.slice(-6)}_
_Generated with blessings from ĀhāraAnanda_ 🪷`;
};

export const getDailyProfit = (orders: Order[]): number => {
  const today = new Date().toDateString();
  return orders
    .filter(order => new Date(order.date).toDateString() === today)
    .reduce((sum, order) => sum + order.total, 0);
};

export const getMonthlyProfit = (orders: Order[]): number => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return orders
    .filter(order => {
      const orderDate = new Date(order.date);
      return orderDate.getMonth() === currentMonth && 
             orderDate.getFullYear() === currentYear;
    })
    .reduce((sum, order) => sum + order.total, 0);
};

export const getYearlyProfit = (orders: Order[]): number => {
  const currentYear = new Date().getFullYear();
  
  return orders
    .filter(order => new Date(order.date).getFullYear() === currentYear)
    .reduce((sum, order) => sum + order.total, 0);
};

export const getChartData = (orders: Order[]) => {
  const data: Record<string, number> = {};
  
  orders.forEach(order => {
    const date = new Date(order.date);
    const key = `${date.getDate()}/${date.getMonth() + 1}`;
    data[key] = (data[key] || 0) + order.total;
  });
  
  return Object.entries(data)
    .sort((a, b) => {
      const [dayA, monthA] = a[0].split('/').map(Number);
      const [dayB, monthB] = b[0].split('/').map(Number);
      return (monthA - monthB) || (dayA - dayB);
    })
    .slice(-7);
};

export const getTotalWeightProcessed = (orders: Order[]): number => {
  return orders.reduce((sum, order) => sum + order.weight, 0);
};

export const getUniqueCustomers = (orders: Order[]): number => {
  return [...new Set(orders.map(o => o.customerName))].length;
};

export const getAverageOrderValue = (orders: Order[]): number => {
  return orders.length > 0 ? orders.reduce((sum, order) => sum + order.total, 0) / orders.length : 0;
};


// Add these to your existing utils functions

export const getMonthlyOrders = (orders: Order[]): number => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  return orders.filter(order => {
    const orderDate = new Date(order.date);
    return orderDate.getMonth() === currentMonth && 
           orderDate.getFullYear() === currentYear;
  }).length;
};

export const getAverageMonthlyRevenue = (orders: Order[]): number => {
  const monthlyRevenue: Record<string, number> = {};
  
  orders.forEach(order => {
    const orderDate = new Date(order.date);
    const key = `${orderDate.getFullYear()}-${orderDate.getMonth()}`;
    monthlyRevenue[key] = (monthlyRevenue[key] || 0) + order.total;
  });
  
  const months = Object.keys(monthlyRevenue);
  if (months.length === 0) return 0;
  
  const totalRevenue = Object.values(monthlyRevenue).reduce((a, b) => a + b, 0);
  return totalRevenue / months.length;
};

export const getCustomerLoyalty = (orders: Order[]): Record<string, number> => {
  const customerOrders: Record<string, number> = {};
  
  orders.forEach(order => {
    customerOrders[order.customerName] = (customerOrders[order.customerName] || 0) + 1;
  });
  
  return customerOrders;
};

export const getBusiestDay = (orders: Order[]): string => {
  if (orders.length === 0) return 'N/A';
  
  const dayCounts: Record<string, number> = {
    'Sunday': 0, 'Monday': 0, 'Tuesday': 0, 'Wednesday': 0,
    'Thursday': 0, 'Friday': 0, 'Saturday': 0
  };
  
  orders.forEach(order => {
    const orderDate = new Date(order.date);
    const dayName = orderDate.toLocaleDateString('en-US', { weekday: 'long' });
    dayCounts[dayName] += 1;
  });
  
  return Object.entries(dayCounts).sort((a, b) => b[1] - a[1])[0][0];
};