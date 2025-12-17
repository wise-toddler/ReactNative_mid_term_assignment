/**
 * OrderConfirmationScreen.js - Order success page
 * Shows order confirmation after successful checkout
 * Displays order details, shipping info, and estimated delivery
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const OrderConfirmationScreen = ({ route, navigation }) => {
  // Get order details from navigation params
  const { order } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Success Animation */}
      <View style={styles.successContainer}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <Text style={styles.successTitle}>Order Placed!</Text>
        <Text style={styles.successSubtitle}>
          Thank you for shopping with us
        </Text>
      </View>

      {/* Order Details Card */}
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderId}>Order #{order.id}</Text>
          <Text style={styles.orderDate}>{order.date}</Text>
        </View>

        <View style={styles.divider} />

        {/* Items */}
        <Text style={styles.sectionTitle}>Items Ordered</Text>
        {order.items.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <Text style={styles.itemQuantity}>{item.quantity}x</Text>
            <Text style={styles.itemName} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.divider} />

        {/* Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Paid</Text>
          <Text style={styles.totalAmount}>${order.total}</Text>
        </View>
      </View>

      {/* Shipping Details Card */}
      <View style={styles.shippingCard}>
        <Text style={styles.sectionTitle}>📍 Shipping To</Text>
        <Text style={styles.customerName}>{order.customer.name}</Text>
        <Text style={styles.addressText}>{order.customer.address}</Text>
        <Text style={styles.addressText}>
          {order.customer.city} - {order.customer.pincode}
        </Text>
        <Text style={styles.contactText}>📱 {order.customer.phone}</Text>
        <Text style={styles.contactText}>📧 {order.customer.email}</Text>
      </View>

      {/* Delivery Info */}
      <View style={styles.deliveryCard}>
        <Text style={styles.deliveryIcon}>🚚</Text>
        <View style={styles.deliveryInfo}>
          <Text style={styles.deliveryTitle}>Estimated Delivery</Text>
          <Text style={styles.deliveryDate}>3-5 Business Days</Text>
        </View>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => navigation.navigate('Products')}
      >
        <Text style={styles.continueButtonText}>Continue Shopping</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.ordersButton}
        onPress={() => navigation.navigate('OrderHistory')}
      >
        <Text style={styles.ordersButtonText}>View All Orders</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FE',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  checkMark: {
    fontSize: 50,
    color: '#fff',
    fontWeight: 'bold',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#888',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  orderDate: {
    fontSize: 14,
    color: '#888',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemQuantity: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6C63FF',
    width: 30,
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  shippingCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  deliveryCard: {
    backgroundColor: '#EEE9FF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  deliveryIcon: {
    fontSize: 36,
    marginRight: 16,
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryTitle: {
    fontSize: 14,
    color: '#666',
  },
  deliveryDate: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  continueButton: {
    backgroundColor: '#6C63FF',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  ordersButton: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6C63FF',
  },
  ordersButtonText: {
    color: '#6C63FF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OrderConfirmationScreen;
