import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { BOTTOM_NAV_HEIGHT } from '../constants';
import { OrderFormProps } from '../types/components';

const OrderForm: React.FC<OrderFormProps> = ({
  customerName,
  setCustomerName,
  phoneNumber,
  setPhoneNumber,
  weight,
  setWeight,
  processingRate,
  setProcessingRate,
  calculateTotal,
  handleSubmitOrder,
}) => {
  return (
    <KeyboardAvoidingView 
      style={styles.formContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={[styles.scrollContainer, styles.scrollContent]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formHeader}>
          <MaterialIcons name="edit" size={40} color="#8B4513" />
          <Text style={styles.formHeaderTitle}>New Order</Text>
          <Text style={styles.formHeaderSubtitle}>Process Raw Spices</Text>
        </View>

        <View style={styles.inputGroup}>
          <MaterialIcons name="person" size={24} color="#8B4513" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Customer Name"
            value={customerName}
            onChangeText={setCustomerName}
            placeholderTextColor="#A1887F"
          />
        </View>

        <View style={styles.inputGroup}>
          <MaterialIcons name="phone" size={24} color="#8B4513" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="WhatsApp Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            placeholderTextColor="#A1887F"
          />
        </View>

        <View style={styles.inputGroup}>
          <FontAwesome5 name="weight" size={24} color="#8B4513" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Weight (in Kg)"
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            placeholderTextColor="#A1887F"
          />
          <Text style={styles.unitLabel}>Kg</Text>
        </View>

        <View style={styles.rateCard}>
          <Text style={styles.rateLabel}>Processing Rate</Text>
          <View style={styles.rateControl}>
            <TouchableOpacity onPress={() => setProcessingRate(Math.max(10, processingRate - 10))}>
              <MaterialIcons name="remove" size={24} color="#8B4513" />
            </TouchableOpacity>
            <Text style={styles.rateValue}>₹{processingRate} per Kg</Text>
            <TouchableOpacity onPress={() => setProcessingRate(processingRate + 10)}>
              <MaterialIcons name="add" size={24} color="#8B4513" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.calculationCard}>
          <Text style={styles.calculationTitle}>Order Calculation</Text>
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Weight:</Text>
            <Text style={styles.calculationValue}>{weight || '0'} Kg</Text>
          </View>
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Rate:</Text>
            <Text style={styles.calculationValue}>₹{processingRate}/Kg</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.calculationRow}>
            <Text style={styles.totalLabel}>Total Amount:</Text>
            <Text style={styles.totalValue}>₹{calculateTotal()}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmitOrder}
        >
          <LinearGradient
            colors={['#8B4513', '#A0522D']}
            style={styles.submitGradient}
          >
            <MaterialIcons name="check-circle" size={24} color="#FFF" />
            <Text style={styles.submitText}>Generate Receipt</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: BOTTOM_NAV_HEIGHT + 40,
  },
  scrollContent: {
    paddingBottom: BOTTOM_NAV_HEIGHT + 20,
  },
  formHeader: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 5,
  },
  formHeaderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5D4037',
    marginTop: 10,
  },
  formHeaderSubtitle: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 5,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 15,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
    color: '#5D4037',
  },
  unitLabel: {
    color: '#8B4513',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  rateCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  rateLabel: {
    fontSize: 16,
    color: '#5D4037',
    marginBottom: 10,
  },
  rateControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rateValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  calculationCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    marginBottom: 30,
    elevation: 5,
  },
  calculationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 20,
    textAlign: 'center',
  },
  calculationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  calculationLabel: {
    fontSize: 16,
    color: '#8D6E63',
  },
  calculationValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5D4037',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5D4037',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  divider: {
    height: 1,
    backgroundColor: '#8B4513',
    marginVertical: 15,
    opacity: 0.3,
  },
  submitButton: {
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 5,
    marginBottom: BOTTOM_NAV_HEIGHT + 10,
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  submitText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default OrderForm;