import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ReceiptModalProps } from '../types/components';

const ReceiptModal: React.FC<ReceiptModalProps> = ({ visible, order, onClose, onShare }) => {
  if (!order) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.receiptModal}>
          <ScrollView>
            <View style={styles.receiptHeader}>
              <MaterialIcons name="receipt" size={50} color="#8B4513" />
              <Text style={styles.receiptTitle}>Order Receipt</Text>
              <Text style={styles.receiptSubtitle}>ĀhāraAnanda Spices</Text>
            </View>

            <View style={styles.receiptBody}>
              <View style={styles.receiptRow}>
                <MaterialIcons name="person" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Customer:</Text>
                <Text style={styles.receiptValue}>{order.customerName}</Text>
              </View>

              <View style={styles.receiptRow}>
                <MaterialIcons name="phone" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Phone:</Text>
                <Text style={styles.receiptValue}>{order.phoneNumber}</Text>
              </View>

              <View style={styles.receiptRow}>
                <FontAwesome5 name="weight" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Weight:</Text>
                <Text style={styles.receiptValue}>{order.weight} Kg</Text>
              </View>

              <View style={styles.receiptRow}>
                <FontAwesome5 name="rupee-sign" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Rate:</Text>
                <Text style={styles.receiptValue}>₹{order.processingRate}/Kg</Text>
              </View>

              <View style={styles.receiptRow}>
                <MaterialIcons name="payments" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Total:</Text>
                <Text style={[styles.receiptValue, styles.receiptTotal]}>
                  ₹{order.total}
                </Text>
              </View>

              <View style={styles.receiptRow}>
                <MaterialIcons name="calendar-today" size={20} color="#5D4037" />
                <Text style={styles.receiptLabel}>Date:</Text>
                <Text style={styles.receiptValue}>
                  {new Date(order.date).toLocaleString()}
                </Text>
              </View>

              <View style={styles.receiptDivider}>
                <MaterialIcons name="star" size={16} color="#FFD700" />
                <MaterialIcons name="star" size={16} color="#FFD700" />
                <MaterialIcons name="star" size={16} color="#FFD700" />
              </View>

              <Text style={styles.receiptMessage}>
                🪷 Thank you for choosing ĀhāraAnanda! 
                May your spices bring flavor and joy to every meal. 🪷
              </Text>

              <Text style={styles.receiptId}>
                Receipt ID: AA{order.id.slice(-6)}
              </Text>
            </View>
          </ScrollView>

          <View style={styles.receiptActions}>
            <TouchableOpacity
              style={styles.shareButton}
              onPress={onShare}
            >
              <LinearGradient
                colors={['#25D366', '#128C7E']}
                style={styles.shareGradient}
              >
                <FontAwesome5 name="whatsapp" size={24} color="#FFF" />
                <Text style={styles.shareText}>Share via WhatsApp</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  receiptModal: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  receiptHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  receiptTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8B4513',
    marginTop: 10,
  },
  receiptSubtitle: {
    fontSize: 14,
    color: '#795548',
    marginTop: 5,
  },
  receiptBody: {
    padding: 10,
  },
  receiptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  receiptLabel: {
    flex: 1,
    fontSize: 16,
    color: '#5D4037',
    marginLeft: 10,
  },
  receiptValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B4513',
  },
  receiptTotal: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  receiptDivider: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  receiptMessage: {
    fontSize: 14,
    color: '#5D4037',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 20,
  },
  receiptId: {
    fontSize: 12,
    color: '#9E9E9E',
    textAlign: 'center',
  },
  receiptActions: {
    marginTop: 20,
  },
  shareButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 10,
  },
  shareGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  shareText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  closeButton: {
    alignItems: 'center',
    padding: 15,
  },
  closeText: {
    color: '#8B4513',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ReceiptModal;