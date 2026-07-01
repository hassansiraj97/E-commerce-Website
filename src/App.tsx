import { useState, useEffect } from 'react';
import { Product, CartItem, Order } from './types';
import { getStoredProducts, saveProducts, getCategories, SEED_PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import AdminLoginForm from './components/AdminLoginForm';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, ShieldCheck, HelpCircle, Truck, Sparkles, Filter, ArrowRight, Tag, Info } from 'lucide-react';

const SEED_ORDERS: Order[] = [
  {
    id: 'ord-9402',
    date: '2026-06-28 14:32',
    items: [
      { productId: 'prod-1', name: 'Zebra DS2208 2D Handheld Barcode Scanner', quantity: 2, price: 149.00 }
    ],
    total: 298.00,
    status: 'Completed',
    customerDetails: {
      name: 'Supermarket Depot Inc.',
      email: 'purchasing@superdepot.com',
      address: '4400 Commerce Pkwy, Sector 4, Dallas TX 75201'
    }
  },
  {
    id: 'ord-9405',
    date: '2026-06-29 09:15',
    items: [
      { productId: 'prod-6', name: 'Star Micronics mPOP Integrated POS Unit', quantity: 1, price: 499.00 },
      { productId: 'prod-8', name: 'Premium Thermal Receipt Paper Rolls (50-Pack)', quantity: 3, price: 59.00 }
    ],
    total: 676.00,
    status: 'Shipped',
    customerDetails: {
      name: 'Chic Clothing Boutique',
      email: 'orders@chicboutique.com',
      address: '77 Fashion Avenue, Suite B, New York NY 10001'
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'storefront' | 'admin'>('storefront');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Admin authentication states
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('retail_automation_admin_auth') === 'true';
  });
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem('retail_automation_admin_password') || 'admin';
  });
  
  // UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Notification banner state
  const [showNotification, setShowNotification] = useState(true);

  // Auth Handlers
  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('retail_automation_admin_auth', 'true');
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('retail_automation_admin_auth');
    setActiveTab('storefront');
  };

  const handleChangePassword = (newPass: string) => {
    setAdminPassword(newPass);
    localStorage.setItem('retail_automation_admin_password', newPass);
  };

  // Load initial data
  useEffect(() => {
    // Products
    const loadedProducts = getStoredProducts();
    setProducts(loadedProducts);

    // Cart
    const storedCart = localStorage.getItem('retail_automation_cart');
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }

    // Orders
    const storedOrders = localStorage.getItem('retail_automation_orders');
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error('Error loading orders', e);
        setOrders(SEED_ORDERS);
      }
    } else {
      localStorage.setItem('retail_automation_orders', JSON.stringify(SEED_ORDERS));
      setOrders(SEED_ORDERS);
    }
  }, []);

  // Sync products to local storage on change
  const handleSetProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    saveProducts(newProducts);
  };

  // Sync cart to local storage on change
  useEffect(() => {
    localStorage.setItem('retail_automation_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync orders to local storage on change
  const handleSetOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('retail_automation_orders', JSON.stringify(newOrders));
  };

  const handleResetCatalog = () => {
    localStorage.removeItem('retail_automation_products');
    setProducts(SEED_PRODUCTS);
  };

  // Cart actions
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    if (product.stock === 0) return;

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.product.id === product.id);
      
      if (existingIdx > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx].quantity = Math.min(newQty, product.stock);
        return updated;
      } else {
        return [...prevCart, { product, quantity: Math.min(quantity, product.stock) }];
      }
    });

    // Automatically open the cart drawer to provide positive interactive feedback
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }

    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.min(quantity, product.stock) };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Checkout flow - places simulated order, updates backoffice stock levels
  const handlePlaceOrder = (customerDetails: { name: string; email: string; address: string }, discountCode?: string) => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const discount = discountCode === 'AUTOMATE20' ? subtotal * 0.2 : 0;
    const totalWithDiscount = subtotal - discount;
    const finalTotal = totalWithDiscount * 1.08; // Include 8% tax

    // Update product stock levels in db
    const updatedProducts = products.map((p) => {
      const purchased = cart.find((item) => item.product.id === p.id);
      if (purchased) {
        return { ...p, stock: Math.max(0, p.stock - purchased.quantity) };
      }
      return p;
    });
    handleSetProducts(updatedProducts);

    // Create Order
    const newOrder: Order = {
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      items: cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      total: finalTotal,
      status: 'Pending',
      customerDetails,
    };

    handleSetOrders([newOrder, ...orders]);
    setCart([]);
  };

  // Filter products for display in Storefront
  const storefrontFilteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = getCategories(products);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans selection:bg-slate-950 selection:text-white">
      
      {/* Promo banner at top */}
      {showNotification && activeTab === 'storefront' && (
        <div className="bg-slate-950 text-white text-center py-2.5 px-4 text-[10px] font-bold uppercase tracking-widest relative flex justify-center items-center gap-2 border-b border-slate-800">
          <Tag className="w-4 h-4 text-gray-400 animate-pulse" />
          <span>CELEBRATING ENTERPRISE GROWTH: USE VOUCHER <strong className="bg-white/20 px-2 py-0.5 text-white border border-white/20">AUTOMATE20</strong> FOR 20% OFF HARDWARE CART</span>
          <button
            onClick={() => setShowNotification(false)}
            className="absolute right-4 hover:text-gray-300 cursor-pointer font-sans"
          >
            ×
          </button>
        </div>
      )}

      {/* Main navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Content wrapper */}
      <main className="flex-grow">
        {activeTab === 'storefront' ? (
          <div>
            {/* Elegant Hero Section */}
            <div className="bg-gray-50 text-slate-900 relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
              {/* Geometric Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
              
              <div className="relative max-w-5xl mx-auto text-center flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center space-x-2 bg-white border border-gray-200 px-4 py-1.5 rounded-none text-[10px] font-bold text-slate-900 mb-6 uppercase tracking-widest shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-slate-500" />
                  <span>Commercial Point-of-Sale Hardware</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-5xl font-bold font-sans tracking-tight leading-tight max-w-4xl"
                >
                  Automate Your Checkout.<br />
                  <span className="text-gray-400 font-light">
                    Scale Your POS Transactions.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-6 text-sm sm:text-base text-gray-500 max-w-2xl leading-relaxed font-light"
                >
                  Premium barcode scanners, thermal receipt printers, Elo touchscreen terminals, and cash drawers engineered to survive high-volume retail checkouts.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-10 flex flex-wrap justify-center gap-4"
                >
                  <button
                    onClick={() => {
                      const el = document.getElementById('catalog-grid-header');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-8 py-4 bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-none border border-slate-950 cursor-pointer flex items-center space-x-2 shadow-xs transition-all duration-200"
                  >
                    <span>Browse Hardware Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveTab('admin')}
                    className="px-8 py-4 bg-white hover:bg-gray-50 text-slate-950 font-bold text-xs uppercase tracking-widest rounded-none border border-gray-200 cursor-pointer transition-all duration-200 shadow-xs"
                  >
                    Manage Database background
                  </button>
                </motion.div>

                {/* Micro info bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-gray-200 w-full text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex items-center justify-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-slate-500" />
                    <span>5-Year Scanner Warranties</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Truck className="w-4 h-4 text-slate-500" />
                    <span>Free Express Shipping</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Cpu className="w-4 h-4 text-slate-500" />
                    <span>100% SDK Integration</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <HelpCircle className="w-4 h-4 text-slate-500" />
                    <span>24/7 Hotline support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Backoffice guide banner */}
            <div className="bg-gray-50 border-b border-gray-200 py-5 px-4 text-center font-sans">
              <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-gray-500 font-light">
                <Info className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>
                  <strong>Business Owner Note:</strong> You can edit pictures, adjust pricing, manage stocks, or add custom products directly using the background catalog! Just click the <strong>Admin Back-Office</strong> toggle on the menu to access database uploads.
                </span>
                <button
                  onClick={() => setActiveTab('admin')}
                  className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-none uppercase tracking-widest text-[9px] transition-colors"
                >
                  Open Backoffice
                </button>
              </div>
            </div>

            {/* Catalog filter navigation & Products Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              
              {/* Section Header */}
              <div id="catalog-grid-header" className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10 border-b border-gray-200 pb-6">
                <div>
                  <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Premium Catalog</span>
                  <h2 className="text-2xl font-bold text-slate-900 mt-1 tracking-tight">Enterprise Retail Equipment</h2>
                </div>

                {/* Horizontal Category filter bar */}
                <div className="flex flex-wrap gap-2.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-200 cursor-pointer rounded-none ${
                        selectedCategory === cat
                          ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Catalog Display Grid */}
              {storefrontFilteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-white border border-gray-100 rounded-none p-8 shadow-xs">
                  <span className="text-gray-400 block text-xs font-light">No hardware models found matching "{searchQuery}" in category "{selectedCategory}".</span>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="mt-4 text-[10px] font-bold text-slate-950 hover:text-slate-800 uppercase tracking-widest cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  <AnimatePresence mode="popLayout">
                    {storefrontFilteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={(p) => handleAddToCart(p, 1)}
                        onQuickView={setSelectedProduct}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        ) : !isAdminAuthenticated ? (
          /* Render administrative passkey gate */
          <AdminLoginForm
            adminPassword={adminPassword}
            onLoginSuccess={handleLoginSuccess}
          />
        ) : (
          /* Render fully operational Admin database panel */
          <AdminPanel
            products={products}
            setProducts={handleSetProducts}
            orders={orders}
            setOrders={handleSetOrders}
            onResetCatalog={handleResetCatalog}
            onLogout={handleAdminLogout}
            adminPassword={adminPassword}
            onChangePassword={handleChangePassword}
          />
        )}
      </main>

      {/* Slide-out Cart overlay drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Detail Popup Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Corporate professional footer */}
      <Footer onSelectCategory={setSelectedCategory} categories={categories} />
    </div>
  );
}

