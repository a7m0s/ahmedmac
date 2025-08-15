import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Sample dairy products data
const dairyProducts = [
  {
    id: 1,
    name: 'wholeMilk',
    category: 'milk',
    price: 25.00,
    originalPrice: 30.00,
    weight: 1,
    unit: 'l',
    image: '/images/whole-milk.jpg',
    description: 'Fresh whole milk from our farm',
    ingredients: ['Milk'],
    nutritionalInfo: {
      calories: 150,
      protein: 8,
      fat: 8,
      carbs: 12
    },
    features: ['fresh', 'pasteurized'],
    inStock: true,
    stockQuantity: 50,
    rating: 4.5,
    reviews: 120,
    isFeatured: true,
    isNew: false,
    isOnSale: true
  },
  {
    id: 2,
    name: 'skimMilk',
    category: 'milk',
    price: 22.00,
    originalPrice: 22.00,
    weight: 1,
    unit: 'l',
    image: '/images/skim-milk.jpg',
    description: 'Low-fat skim milk',
    ingredients: ['Skim Milk'],
    nutritionalInfo: {
      calories: 90,
      protein: 8,
      fat: 0,
      carbs: 12
    },
    features: ['fresh', 'pasteurized', 'low-fat'],
    inStock: true,
    stockQuantity: 30,
    rating: 4.2,
    reviews: 85,
    isFeatured: false,
    isNew: false,
    isOnSale: false
  },
  {
    id: 3,
    name: 'cheddarCheese',
    category: 'cheese',
    price: 45.00,
    originalPrice: 50.00,
    weight: 250,
    unit: 'g',
    image: '/images/cheddar-cheese.jpg',
    description: 'Aged cheddar cheese',
    ingredients: ['Milk', 'Salt', 'Enzymes'],
    nutritionalInfo: {
      calories: 400,
      protein: 25,
      fat: 33,
      carbs: 1
    },
    features: ['aged', 'natural'],
    inStock: true,
    stockQuantity: 20,
    rating: 4.7,
    reviews: 95,
    isFeatured: true,
    isNew: false,
    isOnSale: true
  },
  {
    id: 4,
    name: 'greekYogurt',
    category: 'yogurt',
    price: 35.00,
    originalPrice: 35.00,
    weight: 500,
    unit: 'g',
    image: '/images/greek-yogurt.jpg',
    description: 'Creamy Greek yogurt',
    ingredients: ['Milk', 'Live Cultures'],
    nutritionalInfo: {
      calories: 130,
      protein: 20,
      fat: 4,
      carbs: 8
    },
    features: ['organic', 'probiotic'],
    inStock: true,
    stockQuantity: 40,
    rating: 4.6,
    reviews: 150,
    isFeatured: true,
    isNew: true,
    isOnSale: false
  },
  {
    id: 5,
    name: 'unsaltedButter',
    category: 'butter',
    price: 28.00,
    originalPrice: 28.00,
    weight: 250,
    unit: 'g',
    image: '/images/unsalted-butter.jpg',
    description: 'Pure unsalted butter',
    ingredients: ['Cream'],
    nutritionalInfo: {
      calories: 717,
      protein: 0.9,
      fat: 81,
      carbs: 0.1
    },
    features: ['natural', 'unsalted'],
    inStock: true,
    stockQuantity: 25,
    rating: 4.4,
    reviews: 75,
    isFeatured: false,
    isNew: false,
    isOnSale: false
  },
  {
    id: 6,
    name: 'vanillaIceCream',
    category: 'iceCream',
    price: 40.00,
    originalPrice: 45.00,
    weight: 500,
    unit: 'ml',
    image: '/images/vanilla-ice-cream.jpg',
    description: 'Creamy vanilla ice cream',
    ingredients: ['Milk', 'Cream', 'Sugar', 'Vanilla'],
    nutritionalInfo: {
      calories: 250,
      protein: 4,
      fat: 14,
      carbs: 28
    },
    features: ['natural', 'vanilla'],
    inStock: true,
    stockQuantity: 15,
    rating: 4.8,
    reviews: 200,
    isFeatured: true,
    isNew: false,
    isOnSale: true
  },
  {
    id: 7,
    name: 'mozzarellaCheese',
    category: 'cheese',
    price: 38.00,
    originalPrice: 38.00,
    weight: 200,
    unit: 'g',
    image: '/images/mozzarella-cheese.jpg',
    description: 'Fresh mozzarella cheese',
    ingredients: ['Milk', 'Salt', 'Enzymes'],
    nutritionalInfo: {
      calories: 280,
      protein: 22,
      fat: 20,
      carbs: 2
    },
    features: ['fresh', 'natural'],
    inStock: true,
    stockQuantity: 35,
    rating: 4.3,
    reviews: 110,
    isFeatured: false,
    isNew: false,
    isOnSale: false
  },
  {
    id: 8,
    name: 'heavyCream',
    category: 'cream',
    price: 32.00,
    originalPrice: 32.00,
    weight: 250,
    unit: 'ml',
    image: '/images/heavy-cream.jpg',
    description: 'Heavy whipping cream',
    ingredients: ['Cream'],
    nutritionalInfo: {
      calories: 340,
      protein: 3,
      fat: 36,
      carbs: 3
    },
    features: ['natural', 'whipping'],
    inStock: true,
    stockQuantity: 20,
    rating: 4.1,
    reviews: 60,
    isFeatured: false,
    isNew: false,
    isOnSale: false
  }
];

// Sample orders data
const sampleOrders = [
  {
    id: 'ORD-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 125.00,
    items: [
      { id: 1, name: 'wholeMilk', quantity: 2, price: 25.00 },
      { id: 3, name: 'cheddarCheese', quantity: 1, price: 45.00 },
      { id: 4, name: 'greekYogurt', quantity: 1, price: 35.00 }
    ],
    shippingAddress: '123 Main St, Cairo, Egypt',
    trackingNumber: 'TRK-123456789'
  },
  {
    id: 'ORD-002',
    date: '2024-01-10',
    status: 'processing',
    total: 78.00,
    items: [
      { id: 2, name: 'skimMilk', quantity: 2, price: 22.00 },
      { id: 5, name: 'unsaltedButter', quantity: 1, price: 28.00 },
      { id: 8, name: 'heavyCream', quantity: 1, price: 32.00 }
    ],
    shippingAddress: '456 Oak Ave, Giza, Egypt',
    trackingNumber: 'TRK-987654321'
  }
];

export const useStore = create(
  persist(
    (set, get) => ({
      // Products
      products: dairyProducts,
      
      // Cart
      cart: [],
      cartTotal: 0,
      
      // User Authentication
      user: null,
      isAuthenticated: false,
      
      // Orders
      orders: sampleOrders,
      
      // Wishlist
      wishlist: [],
      
      // UI State
      language: 'en',
      searchQuery: '',
      filters: {
        category: 'all',
        priceRange: [0, 1000],
        features: [],
        inStock: false,
        sortBy: 'newest'
      },
      
      // Cart Actions
      addToCart: (product) => {
        const { cart } = get();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          set({
            cart: [...cart, { ...product, quantity: 1 }]
          });
        }
        
        get().updateCartTotal();
      },
      
      updateCartItemQuantity: (productId, quantity) => {
        const { cart } = get();
        set({
          cart: cart.map(item =>
            item.id === productId
              ? { ...item, quantity: Math.max(0, quantity) }
              : item
          )
        });
        get().updateCartTotal();
      },
      
      removeFromCart: (productId) => {
        const { cart } = get();
        set({
          cart: cart.filter(item => item.id !== productId)
        });
        get().updateCartTotal();
      },
      
      clearCart: () => {
        set({ cart: [] });
        get().updateCartTotal();
      },
      
      updateCartTotal: () => {
        const { cart } = get();
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ cartTotal: total });
      },
      
      // Authentication Actions
      login: (userData) => {
        set({
          user: userData,
          isAuthenticated: true
        });
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          cart: [],
          wishlist: []
        });
        get().updateCartTotal();
      },
      
      register: (userData) => {
        set({
          user: userData,
          isAuthenticated: true
        });
      },
      
      // Order Actions
      placeOrder: (orderData) => {
        const { orders } = get();
        const newOrder = {
          id: `ORD-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          status: 'processing',
          ...orderData
        };
        
        set({
          orders: [newOrder, ...orders],
          cart: []
        });
        get().updateCartTotal();
        
        return newOrder;
      },
      
      updateOrderStatus: (orderId, status) => {
        const { orders } = get();
        set({
          orders: orders.map(order =>
            order.id === orderId
              ? { ...order, status }
              : order
          )
        });
      },
      
      // Wishlist Actions
      addToWishlist: (product) => {
        const { wishlist } = get();
        if (!wishlist.find(item => item.id === product.id)) {
          set({ wishlist: [...wishlist, product] });
        }
      },
      
      removeFromWishlist: (productId) => {
        const { wishlist } = get();
        set({
          wishlist: wishlist.filter(item => item.id !== productId)
        });
      },
      
      // Filter Actions
      setFilter: (filterType, value) => {
        set({
          filters: {
            ...get().filters,
            [filterType]: value
          }
        });
      },
      
      clearFilters: () => {
        set({
          filters: {
            category: 'all',
            priceRange: [0, 1000],
            features: [],
            inStock: false,
            sortBy: 'newest'
          }
        });
      },
      
      // Language Actions
      setLanguage: (language) => {
        set({ language });
      },
      
      // Search Actions
      setSearchQuery: (query) => {
        set({ searchQuery: query });
      },
      
      // Product Filtering
      getFilteredProducts: () => {
        const { products, filters, searchQuery } = get();
        let filtered = [...products];
        
        // Search filter
        if (searchQuery) {
          filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        
        // Category filter
        if (filters.category !== 'all') {
          filtered = filtered.filter(product => product.category === filters.category);
        }
        
        // Price range filter
        filtered = filtered.filter(product =>
          product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
        );
        
        // Features filter
        if (filters.features.length > 0) {
          filtered = filtered.filter(product =>
            filters.features.some(feature => product.features.includes(feature))
          );
        }
        
        // In stock filter
        if (filters.inStock) {
          filtered = filtered.filter(product => product.inStock);
        }
        
        // Sorting
        switch (filters.sortBy) {
          case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
          case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
          case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
          case 'popular':
            filtered.sort((a, b) => b.reviews - a.reviews);
            break;
          default:
            break;
        }
        
        return filtered;
      },
      
      // Featured products
      getFeaturedProducts: () => {
        const { products } = get();
        return products.filter(product => product.isFeatured);
      },
      
      // New arrivals
      getNewProducts: () => {
        const { products } = get();
        return products.filter(product => product.isNew);
      },
      
      // On sale products
      getOnSaleProducts: () => {
        const { products } = get();
        return products.filter(product => product.isOnSale);
      }
    }),
    {
      name: 'egypt-dairy-store',
      partialize: (state) => ({
        cart: state.cart,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        orders: state.orders,
        wishlist: state.wishlist,
        language: state.language,
        filters: state.filters
      })
    }
  )
); 