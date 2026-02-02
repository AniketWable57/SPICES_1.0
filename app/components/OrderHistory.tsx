import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BOTTOM_NAV_HEIGHT } from '../constants';
import { OrderHistoryProps } from '../types/components';

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders, onOrderPress }) => {
  return (
    <ScrollView 
      style={styles.historyContainer}
      contentContainerStyle={[styles.historyContent, styles.scrollContent]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.historyHeader}>
        <MaterialIcons name="history" size={40} color="#8B4513" />
        <Text style={styles.historyTitle}>Order History</Text>
        <Text style={styles.historySubtitle}>Recent Spice Processing</Text>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyHistory}>
          <MaterialIcons name="inventory" size={60} color="#CCCCCC" />
          <Text style={styles.emptyText}>No orders yet</Text>
          <Text style={styles.emptySubtext}>Create your first order to see history</Text>
        </View>
      ) : (
        orders.map((order) => (
          <TouchableOpacity
            key={order.id}
            style={styles.orderCard}
            onPress={() => onOrderPress(order)}
          >
            <LinearGradient
              colors={['#FFF', '#FFF8F0']}
              style={styles.orderGradient}
            >
              <View style={styles.orderHeader}>
                <MaterialIcons name="person" size={20} color="#8B4513" />
                <Text style={styles.orderCustomer}>{order.customerName}</Text>
                <Text style={styles.orderDate}>
                  {new Date(order.date).toLocaleDateString()}
                </Text>
              </View>
              
              <View style={styles.orderDetails}>
                <View style={styles.orderDetailRow}>
                  <FontAwesome5 name="weight" size={16} color="#795548" />
                  <Text style={styles.orderDetailLabel}>Weight:</Text>
                  <Text style={styles.orderDetailValue}>{order.weight} Kg</Text>
                </View>
                
                <View style={styles.orderDetailRow}>
                  <FontAwesome5 name="rupee-sign" size={16} color="#795548" />
                  <Text style={styles.orderDetailLabel}>Amount:</Text>
                  <Text style={styles.orderDetailValue}>₹{order.total}</Text>
                </View>
              </View>
              
              <View style={styles.orderStatus}>
                <MaterialIcons name="verified" size={16} color="#4CAF50" />
                <Text style={styles.statusText}>{order.status}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  historyContainer: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  historyContent: {
    paddingBottom: BOTTOM_NAV_HEIGHT + 20,
  },
  scrollContent: {
    paddingBottom: BOTTOM_NAV_HEIGHT + 20,
  },
  historyHeader: {
    backgroundColor: '#FFF',
    padding: 30,
    alignItems: 'center',
    elevation: 3,
  },
  historyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5D4037',
    marginTop: 10,
  },
  historySubtitle: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 5,
  },
  emptyHistory: {
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#CCCCCC',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#CCCCCC',
    marginTop: 10,
    textAlign: 'center',
  },
  orderCard: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 15,
    elevation: 3,
  },
  orderGradient: {
    borderRadius: 15,
    padding: 20,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  orderCustomer: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
    marginLeft: 10,
  },
  orderDate: {
    fontSize: 12,
    color: '#8D6E63',
  },
  orderDetails: {
    marginBottom: 15,
  },
  orderDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderDetailLabel: {
    fontSize: 14,
    color: '#795548',
    marginLeft: 8,
    marginRight: 5,
  },
  orderDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5D4037',
  },
  orderStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default OrderHistory;