/**
 * App.js - Main entry point for PocketBazaar
 * Sets up navigation and wraps app with CartProvider for global state
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartProvider, useCart } from './src/context/CartContext';

import ProductListScreen from './src/screens/ProductListScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import OrderHistoryScreen from './src/screens/OrderHistoryScreen';
import OrderConfirmationScreen from './src/screens/OrderConfirmationScreen';

// Create stack navigator for screen management
const Stack = createNativeStackNavigator();

// Cart icon button with badge showing item count
const CartButton = ({ navigation }) => {
  const { cart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <TouchableOpacity
      style={styles.cartButton}
      onPress={() => navigation.navigate('Cart')}
    >
      <View style={styles.cartIconContainer}>
        <Text style={styles.cartIcon}>🛒</Text>
      </View>
      {itemCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{itemCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// Custom header title with logo and tagline
const HeaderTitle = () => (
  <View style={styles.headerTitleContainer}>
    <Text style={styles.headerLogo}>🛍️</Text>
    <View>
      <Text style={styles.headerTitle}>Pocket Bazaar</Text>
      <Text style={styles.headerSubtitle}>Shop Smart, Live Better</Text>
    </View>
  </View>
);

// Main navigation component with all screen routes
const Navigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6C63FF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: '#F8F9FE',
        },
      }}
    >
      <Stack.Screen
        name="Products"
        component={ProductListScreen}
        options={({ navigation }) => ({
          headerTitle: () => <HeaderTitle />,
          headerRight: () => <CartButton navigation={navigation} />,
          headerLeft: () => (
            <TouchableOpacity
              style={styles.ordersButton}
              onPress={() => navigation.navigate('OrderHistory')}
            >
              <View style={styles.ordersIconContainer}>
                <Text style={styles.ordersIcon}>📦</Text>
              </View>
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: 'Product Details',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: '🛒 Your Cart',
        }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{
          title: '💳 Checkout',
        }}
      />
      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{
          title: '📦 My Orders',
        }}
      />
      <Stack.Screen
        name="OrderConfirmation"
        component={OrderConfirmationScreen}
        options={{
          title: '✅ Order Confirmed',
          headerBackVisible: false,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Navigation />
      </NavigationContainer>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    fontSize: 28,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  cartButton: {
    marginRight: 8,
    position: 'relative',
  },
  cartIconContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
  },
  cartIcon: {
    fontSize: 22,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6C63FF',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  ordersButton: {
    marginLeft: 8,
  },
  ordersIconContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
  },
  ordersIcon: {
    fontSize: 20,
  },
});
