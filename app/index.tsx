import * as Linking from 'expo-linking';
import { Stack } from 'expo-router'; // Add this import
import React, { useState } from 'react';
import { Alert, Clipboard, Share, StyleSheet, View } from 'react-native';

import { AnalyticsDashboard, BottomNavigation, HomeDashboard, OrderForm, OrderHistory, ReceiptModal } from './components';
import { DEFAULT_PROCESSING_RATE } from './constants';
import { useOrders } from './hooks/useOrders';
import { Order, TabType } from './types';
import { calculateTotal, createWhatsAppMessage } from './utils';

export default function Index() {
  // Order form state
  const [customerName, setCustomerName] = useState('');
  const [weight, setWeight] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  // App state
  const { orders, addOrder } = useOrders();
  const [processingRate, setProcessingRate] = useState(DEFAULT_PROCESSING_RATE);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('new');

  const handleSubmitOrder = () => {
    if (!customerName.trim() || !weight || !phoneNumber.trim()) {
      Alert.alert('Incomplete Form', 'Please fill all fields');
      return;
    }

    const total = calculateTotal(weight, processingRate);
    const newOrder: Order = {
      id: Date.now().toString(),
      customerName: customerName.trim(),
      weight: parseFloat(weight),
      total,
      processingRate,
      phoneNumber: phoneNumber.trim(),
      date: new Date().toISOString(),
      status: 'Paid',
    };

    addOrder(newOrder);
    setCurrentOrder(newOrder);
    
    // Clear form
    setCustomerName('');
    setWeight('');
    setPhoneNumber('');
    
    // Show receipt
    setShowReceipt(true);
  };

  const handleShareReceipt = async () => {
    if (!currentOrder) return;

    try {
      const message = createWhatsAppMessage(currentOrder);
      
      Alert.alert(
        'Share Receipt',
        'How would you like to share?',
        [
          {
            text: 'WhatsApp Message',
            onPress: async () => {
              try {
                const phoneNumber = currentOrder.phoneNumber.replace(/\D/g, '');
                const whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
                
                const canOpen = await Linking.canOpenURL(whatsappUrl);
                if (canOpen) {
                  await Linking.openURL(whatsappUrl);
                } else {
                  await Share.share({
                    message: message,
                    title: 'ĀhāraAnanda Receipt',
                  });
                }
              } catch (error) {
                await Share.share({
                  message: message,
                  title: 'ĀhāraAnanda Receipt',
                });
              }
            },
          },
          {
            text: 'Copy to Clipboard',
            onPress: async () => {
              try {
                const message = createWhatsAppMessage(currentOrder);
                Clipboard.setString(message);
                Alert.alert('Success', 'Receipt copied to clipboard!');
              } catch (error) {
                Alert.alert('Error', 'Failed to copy to clipboard');
              }
            },
          },
          {
            text: 'Share via Other Apps',
            onPress: async () => {
              try {
                await Share.share({
                  message: createWhatsAppMessage(currentOrder),
                  title: 'ĀhāraAnanda Receipt',
                });
              } catch (error) {
                Alert.alert('Error', 'Failed to share receipt');
              }
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('Share error:', error);
      Alert.alert('Error', 'Failed to share receipt');
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard orders={orders} />;
      case 'new':
        return (
          <OrderForm
            customerName={customerName}
            setCustomerName={setCustomerName}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            weight={weight}
            setWeight={setWeight}
            processingRate={processingRate}
            setProcessingRate={setProcessingRate}
            calculateTotal={() => calculateTotal(weight, processingRate)}
            handleSubmitOrder={handleSubmitOrder}
          />
        );
      case 'history':
        return <OrderHistory 
          orders={orders} 
          onOrderPress={(order) => {
            setCurrentOrder(order);
            setShowReceipt(true);
          }}
        />;
      case 'analytics':
        return <AnalyticsDashboard orders={orders} />;
    }
  };

  return (
    <>
      {/* Add this Stack.Screen component to hide the header */}
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.container}>
        {renderActiveTab()}

        <BottomNavigation
          activeTab={activeTab}
          onTabPress={setActiveTab}
        />

        <ReceiptModal
          visible={showReceipt}
          order={currentOrder}
          onClose={() => setShowReceipt(false)}
          onShare={handleShareReceipt}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
});