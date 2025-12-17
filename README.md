# Pocket Bazaar

A mini e-commerce app built with React Native & Expo for the mid-trimester project.

## What's this about?

It's a simple shopping app where you can browse products, add them to cart, checkout with your details, and see your order history. Nothing fancy, just the basics done right.

## Screenshots

| Home | Product Detail | Cart |
|------|----------------|------|
| ![Home](screenshots/home.jpeg) | ![Detail](screenshots/detail.jpeg) | ![Cart](screenshots/cart.jpeg) |

| Checkout | Order History |
|----------|---------------|
| ![Checkout](screenshots/checkout.jpeg) | ![History](screenshots/history.jpeg) |

## Features

### Done
- [x] Product listing from FakeStore API
- [x] Search products by name
- [x] Filter by category (electronics, clothing, jewelery)
- [x] Product detail page with full info
- [x] Add to cart from listing & detail page
- [x] Cart with +/- quantity controls
- [x] Remove items from cart
- [x] Auto-calculate total price
- [x] Checkout form with validation
- [x] Order confirmation screen
- [x] Order history (saved locally)
- [x] Cart persists on refresh

### Validation Rules
- Name: required
- Email: valid email format
- Phone: 10 digits
- Address: required
- City: required
- Pincode: 6 digits

## Tech Stack

- **Expo** - React Native framework
- **React Navigation** - Screen navigation (stack)
- **Axios** - API calls
- **AsyncStorage** - Local data persistence
- **Context API** - State management

## Project Structure

```
PocketBazaar/
├── App.js                 # Navigation setup
├── src/
│   ├── context/
│   │   └── CartContext.js # Global cart state
│   └── screens/
│       ├── ProductListScreen.js
│       ├── ProductDetailScreen.js
│       ├── CartScreen.js
│       ├── CheckoutScreen.js
│       ├── OrderConfirmationScreen.js
│       └── OrderHistoryScreen.js
```

## How to Run

```bash
# install dependencies
npm install

# start dev server
npx expo start

# run on web
press w

# run on android
press a (needs emulator)

# run on phone
scan QR with Expo Go app
```

If you're on mobile hotspot, use tunnel mode:
```bash
npx expo start --tunnel
```

## API Used

[FakeStore API](https://fakestoreapi.com/) - free fake e-commerce API

Endpoints:
- `GET /products` - all products
- `GET /products/:id` - single product

## Data Storage

Using AsyncStorage to save:
- Cart items (survives refresh)
- Order history (all past orders)

## Folder Info

| File | What it does |
|------|--------------|
| `CartContext.js` | Manages cart state, orders, AsyncStorage |
| `ProductListScreen.js` | Home page with grid, search, filters |
| `ProductDetailScreen.js` | Single product view |
| `CartScreen.js` | Shopping cart |
| `CheckoutScreen.js` | Form + validation |
| `OrderHistoryScreen.js` | Past orders |

---
