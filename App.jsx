import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  ShoppingCart, 
  X, 
  CheckCircle2, 
  Package, 
  Palette, 
  ClipboardList, 
  TrendingUp, 
  Phone, 
  MapPin, 
  User, 
  Store, 
  Sparkles, 
  AlertCircle,
  Check,
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';

// --- DONNÉES INITIALES (DÉMARRAGE RAPIDE) ---
const DEFAULT_SETTINGS = {
  storeName: "Teranga Prestige",
  slogan: "L'excellence du shopping moderne livré chez vous en un clic",
  promoBanner: "🎉 Livraison gratuite à Dakar & Saint-Louis dès 25 000 FCFA d'achats !",
  themeColor: "emerald",
  currency: "FCFA",
  whatsapp: "+221 77 000 00 00",
  address: "Saint-Louis & Dakar, Sénégal"
};

const STARTER_PRODUCTS = [
  {
    id: "prod-1",
    name: "Montre Chronographe Élite",
    price: 35000,
    category: "Accessoires",
    stock: 12,
    description: "Montre élégante en acier inoxydable avec bracelet cuir véritable, résistante à l'eau.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    createdAt: Date.now() - 4000
  },
  {
    id: "prod-2",
    name: "Écouteurs Sans Fil Pro ANC",
    price: 22500,
    category: "Électronique",
    stock: 8,
    description: "Réduction de bruit active, autonomie de 24h avec boîtier de charge rapide.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    createdAt: Date.now() - 3000
  },
  {
    id: "prod-3",
    name: "Sac à Dos Urbain Imperméable",
    price: 18000,
    category: "Mode",
    stock: 15,
    description: "Compartiment rembourré pour ordinateur 15 pouces, port USB intégré.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    createdAt: Date.now() - 2000
  },
  {
    id: "prod-4",
    name: "Parfum Oud Royal 100ml",
    price: 28000,
    category: "Beauté",
    stock: 5,
    description: "Fragrance boisée et ambrée longue tenue, notes orientales raffinées.",
    imageUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
    createdAt: Date.now() - 1000
  }
];

const THEME_PALETTES = {
  emerald: {
    name: "Émeraude",
    primary: "bg-emerald-600 hover:bg-emerald-700 text-white",
    text: "text-emerald-600",
    ring: "focus:ring-emerald-500",
    gradient: "from-emerald-900 via-emerald-800 to-teal-900"
  },
  indigo: {
    name: "Indigo Royal",
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
    text: "text-indigo-600",
    ring: "focus:ring-indigo-500",
    gradient: "from-indigo-950 via-indigo-900 to-blue-900"
  },
  amber: {
    name: "Or & Ambre",
    primary: "bg-amber-600 hover:bg-amber-700 text-white",
    text: "text-amber-600",
    ring: "focus:ring-amber-500",
    gradient: "from-stone-900 via-amber-950 to-stone-900"
  },
  rose: {
    name: "Rubis Moderne",
    primary: "bg-rose-600 hover:bg-rose-700 text-white",
    text: "text-rose-600",
    ring: "focus:ring-rose-500",
    gradient: "from-rose-950 via-rose-900 to-pink-950"
  },
  slate: {
    name: "Noir Minimaliste",
    primary: "bg-slate-900 hover:bg-slate-800 text-white",
    text: "text-slate-900",
    ring: "focus:ring-slate-700",
    gradient: "from-slate-950 via-slate-900 to-zinc-900"
  }
};

const PRESET_IMAGES = [
  { label: "Montre", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
  { label: "Casque Audio", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" },
  { label: "Sneakers", url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { label: "Parfum", url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80" },
  { label: "Sac", url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80" },
  { label: "Smartphone", url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80" }
];

export default function App() {
  // --- ÉTATS NAVIGATION ---
  const [viewMode, setViewMode] = useState('store'); // 'store' | 'admin'
  const [adminTab, setAdminTab] = useState('products'); // 'products' | 'customize' | 'orders'
  const [notification, setNotification] = useState(null);

  // --- ÉTATS DONNÉES (AVEC SAUVEGARDE AUTOMATIQUE LOCALE) ---
  const [storeSettings, setStoreSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('boutique_settings_v1');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('boutique_products_v1');
      return saved ? JSON.parse(saved) : STARTER_PRODUCTS;
    } catch {
      return STARTER_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('boutique_orders_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('boutique_settings_v1', JSON.stringify(storeSettings));
    } catch (e) { console.error(e); }
  }, [storeSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('boutique_products_v1', JSON.stringify(products));
    } catch (e) { console.error(e); }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('boutique_orders_v1', JSON.stringify(orders));
    } catch (e) { console.error(e); }
  }, [orders]);

  // --- ÉTATS DE LA BOUTIQUE (FILTRES & PANIER) ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [sortBy, setSortBy] = useState('newest');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [customerForm, setCustomerForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    paymentMethod: 'Wave'
  });

  // --- ÉTATS FORMULAIRES ADMIN ---
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: 'Électronique',
    stock: '10',
    description: '',
    imageUrl: PRESET_IMAGES[0].url
  });
  const [settingsForm, setSettingsForm] = useState(storeSettings);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // --- UTILITAIRES ---
  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const formatPrice = (amount) => {
    const num = Number(amount) || 0;
    return `${num.toLocaleString('fr-FR')} ${storeSettings.currency}`;
  };

  const theme = THEME_PALETTES[storeSettings.themeColor] || THEME_PALETTES.emerald;

  // --- LOGIQUE BOUTIQUE ---
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return ['Toutes', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesCat = selectedCategory === 'Toutes' || p.category === selectedCategory;
        const matchesSearch = 
          p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
        if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  // --- LOGIQUE PANIER & COMMANDE ---
  const addToCart = (product) => {
    if (product.stock <= 0) {
      showToast("Ce produit est en rupture de stock", "error");
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          showToast("Stock maximum atteint pour cet article", "error");
          return prev;
        }
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`"${product.name}" ajouté au panier`);
  };

  const updateCartQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const nextQty = item.quantity + delta;
        if (nextQty <= 0) return null;
        if (nextQty > item.stock) {
          showToast("Quantité supérieure au stock disponible", "error");
          return item;
        }
        return { ...item, quantity: nextQty };
      }
      return item;
    }).filter(Boolean));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const newOrder = {
      id: `order-${Date.now()}`,
      customer: customerForm,
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity
      })),
      total: cartTotal,
      currency: storeSettings.currency,
      status: 'En attente',
      createdAt: Date.now(),
      orderNumber: `CMD-${Math.floor(100000 + Math.random() * 900000)}`
    };

    setOrders(prev => [newOrder, ...prev]);

    // Mise à jour des stocks
    setProducts(prev => prev.map(prod => {
      const bought = cart.find(c => c.id === prod.id);
      if (!bought) return prod;
      return { ...prod, stock: Math.max(0, Number(prod.stock) - bought.quantity) };
    }));

    setCart([]);
    setCheckoutStep('success');
    showToast("Votre commande a été enregistrée avec succès !");
  };

  // --- LOGIQUE ADMIN ---
  const openAddProductModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      category: 'Électronique',
      stock: '10',
      description: '',
      imageUrl: PRESET_IMAGES[0].url
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      price: String(product.price || ''),
      category: product.category || 'Général',
      stock: String(product.stock ?? 0),
      description: product.description || '',
      imageUrl: product.imageUrl || PRESET_IMAGES[0].url
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const payload = {
      name: productForm.name.trim(),
      price: Number(productForm.price),
      category: productForm.category.trim() || 'Général',
      stock: Number(productForm.stock),
      description: productForm.description.trim(),
      imageUrl: productForm.imageUrl.trim() || PRESET_IMAGES[0].url
    };

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...payload } : p));
      showToast("Produit mis à jour !");
    } else {
      setProducts(prev => [{ id: `prod-${Date.now()}`, ...payload, createdAt: Date.now() }, ...prev]);
      showToast("Nouveau produit ajouté à la boutique !");
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirmId(null);
    showToast("Produit supprimé du catalogue");
  };

  const handleSaveStoreSettings = (e) => {
    e.preventDefault();
    setStoreSettings(settingsForm);
    showToast("Apparence de la boutique mise à jour !");
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast(`Statut mis à jour : ${newStatus}`);
  };

  const adminStats = useMemo(() => {
    const validOrders = orders.filter(o => o.status !== 'Annulée');
    const revenue = validOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
    const pendingCount = orders.filter(o => o.status === 'En attente').length;
    const lowStockCount = products.filter(p => Number(p.stock) <= 3).length;
    return { revenue, pendingCount, lowStockCount, totalOrders: orders.length };
  }, [orders, products]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {notification && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl border transition-all duration-300 ${
          notification.type === 'error' 
            ? 'bg-red-600 text-white border-red-500' 
            : 'bg-slate-900 text-white border-slate-700'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
          <span className="text-sm font-medium">{notification.message}</span>
        </div>
      )}

      {storeSettings.promoBanner && viewMode === 'store' && (
        <div className={`bg-gradient-to-r ${theme.gradient} text-white text-xs sm:text-sm py-2.5 px-4 text-center font-medium tracking-wide`}>
          {storeSettings.promoBanner}
        </div>
      )}

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div onClick={() => setViewMode('store')} className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${theme.primary} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-none">
                {storeSettings.storeName}
              </h1>
              <span className="text-xs text-slate-500 hidden sm:inline-block mt-1">
                {viewMode === 'admin' ? 'Panneau de Gestion' : 'Boutique Officielle'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
              <button
                onClick={() => setViewMode('store')}
                className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  viewMode === 'store' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Boutique</span>
              </button>
              <button
                onClick={() => {
                  setSettingsForm(storeSettings);
                  setViewMode('admin');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all relative ${
                  viewMode === 'admin' ? `${theme.primary} shadow-sm` : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Gérer la page</span>
                {adminStats.pendingCount > 0 && viewMode !== 'admin' && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {adminStats.pendingCount}
                  </span>
                )}
              </button>
            </div>

            {viewMode === 'store' && (
              <button
                onClick={() => {
                  setCheckoutStep('cart');
                  setIsCartOpen(true);
                }}
                className={`relative p-2.5 sm:px-4 sm:py-2.5 rounded-xl ${theme.primary} flex items-center gap-2 shadow-md transition-transform active:scale-95`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden md:inline text-sm font-semibold">Panier</span>
                {cartCount > 0 && (
                  <span className="bg-white text-slate-900 text-xs font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {viewMode === 'store' && (
        <main className="flex-1">
          <section className={`bg-gradient-to-br ${theme.gradient} text-white py-12 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden`}>
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs sm:text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Nouvelle Collection Disponible</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                  Bienvenue chez {storeSettings.storeName}
                </h2>
                <p className="text-base sm:text-lg text-white/85 mb-8 leading-relaxed">
                  {storeSettings.slogan}
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <a href="#catalogue" className="px-6 py-3.5 bg-white text-slate-900 font-bold rounded-xl shadow-lg hover:bg-slate-100 transition-all flex items-center gap-2">
                    <span>Découvrir le catalogue</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => {
                      setSettingsForm(storeSettings);
                      setViewMode('admin');
                    }}
                    className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/20 transition-all text-sm"
                  >
                    Personnaliser cette boutique
                  </button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-sm w-full text-sm space-y-3 shadow-2xl">
                <div className="font-bold text-base flex items-center gap-2 border-b border-white/15 pb-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                  <span>Garanties {storeSettings.storeName}</span>
                </div>
                <p className="text-white/85 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 text-white/70" />
                  <span>{storeSettings.address}</span>
                </p>
                <p className="text-white/85 flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-white/70" />
                  <span>Service Client : {storeSettings.whatsapp}</span>
                </p>
                <p className="text-xs text-white/70 pt-1">
                  Paiement sécurisé via Wave, Orange Money ou à la livraison.
                </p>
              </div>
            </div>
          </section>

          <section id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat ? `${theme.primary} shadow-sm` : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Rechercher un article..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 ${theme.ring}`}
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`w-full sm:w-auto pl-3.5 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 ${theme.ring}`}
                >
                  <option value="newest">Nouveautés</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-800">Aucun produit trouvé</h3>
                <p className="text-slate-500 text-sm mt-1">
                  Modifiez vos filtres ou ajoutez des articles depuis l'espace de gestion.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map(product => {
                  const inStock = Number(product.stock) > 0;
                  return (
                    <div key={product.id} className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                        <img
                          src={product.imageUrl || PRESET_IMAGES[0].url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => { e.target.src = PRESET_IMAGES[0].url; }}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-800 shadow-sm">
                          {product.category}
                        </span>
                        {!inStock && (
                          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center">
                            <span className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg">
                              Rupture de stock
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">{product.name}</h3>
                          <p className="text-slate-500 text-xs mt-2 line-clamp-2 leading-relaxed">{product.description}</p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="flex items-center justify-between mb-3">
                            <span className={`text-lg font-extrabold ${theme.text}`}>{formatPrice(product.price)}</span>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                              inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                            }`}>
                              {inStock ? `${product.stock} en stock` : 'Épuisé'}
                            </span>
                          </div>

                          <button
                            disabled={!inStock}
                            onClick={() => addToCart(product)}
                            className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                              inStock ? `${theme.primary} shadow-sm active:scale-[0.98]` : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            <ShoppingCart className="w-4 h-4" />
                            <span>{inStock ? 'Ajouter au panier' : 'Indisponible'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      )}

      {viewMode === 'admin' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Gestion de votre Boutique</h2>
                <p className="text-slate-500 text-sm mt-1">Modifiez vos produits, personnalisez votre page et suivez vos ventes.</p>
              </div>
              <button
                onClick={openAddProductModal}
                className={`px-5 py-3 rounded-xl ${theme.primary} font-bold text-sm flex items-center justify-center gap-2 shadow-md self-start sm:self-auto`}
              >
                <Plus className="w-5 h-5" />
                <span>Ajouter un produit</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Chiffre d'Affaires</span>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">{formatPrice(adminStats.revenue)}</div>
                <p className="text-xs text-slate-400 mt-1">Commandes validées</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Commandes en attente</span>
                  <ClipboardList className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">{adminStats.pendingCount}</div>
                <p className="text-xs text-slate-400 mt-1">Sur {adminStats.totalOrders} au total</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Articles en catalogue</span>
                  <Package className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">{products.length}</div>
                <p className="text-xs text-slate-400 mt-1">{adminStats.lowStockCount} en stock faible</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Thème Actif</span>
                  <Palette className="w-4 h-4 text-rose-500" />
                </div>
                <div className="text-lg font-extrabold text-slate-900 mt-2 flex items-center gap-2">
                  <span className={`w-3.5 h-3.5 rounded-full ${theme.primary.split(' ')[0]}`} />
                  <span>{theme.name}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Devise : {storeSettings.currency}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-slate-200 mb-6 overflow-x-auto">
            <button
              onClick={() => setAdminTab('products')}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                adminTab === 'products' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Produits ({products.length})</span>
            </button>
            <button
              onClick={() => setAdminTab('orders')}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                adminTab === 'orders' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Commandes Clients ({orders.length})</span>
              {adminStats.pendingCount > 0 && (
                <span className="px-2 py-0.5 text-xs bg-amber-100 text-amber-800 rounded-full">{adminStats.pendingCount}</span>
              )}
            </button>
            <button
              onClick={() => {
                setSettingsForm(storeSettings);
                setAdminTab('customize');
              }}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                adminTab === 'customize' ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Personnaliser la Boutique</span>
            </button>
          </div>

          {adminTab === 'products' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-bold">
                      <th className="py-4 px-5">Produit</th>
                      <th className="py-4 px-4">Catégorie</th>
                      <th className="py-4 px-4">Prix</th>
                      <th className="py-4 px-4">Stock</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {products.map(product => (
                      <tr key={product.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3.5">
                            <img src={product.imageUrl || PRESET_IMAGES[0].url} alt={product.name} className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0" />
                            <div>
                              <div className="font-bold text-slate-900">{product.name}</div>
                              <div className="text-xs text-slate-500 line-clamp-1 max-w-xs">{product.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">{product.category}</span>
                        </td>
                        <td className="py-4 px-4 font-bold text-slate-900">{formatPrice(product.price)}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            Number(product.stock) === 0 ? 'bg-red-100 text-red-700' :
                            Number(product.stock) <= 3 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {product.stock} unités
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right">
                          {deleteConfirmId === product.id ? (
                            <div className="inline-flex items-center gap-2">
                              <button onClick={() => handleDeleteProduct(product.id)} className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700">Confirmer</button>
                              <button onClick={() => setDeleteConfirmId(null)} className="px-2.5 py-1.5 bg-slate-200 text-slate-700 text-xs font-bold rounded-lg">Annuler</button>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-2">
                              <button onClick={() => openEditProductModal(product)} className="p-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit3 className="w-4 h-4" /></button>
                              <button onClick={() => setDeleteConfirmId(product.id)} className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                  <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-slate-800">Aucune commande pour le moment</h3>
                  <p className="text-sm text-slate-500 mt-1">Passez une commande test depuis l'onglet "Boutique" pour la voir apparaître ici !</p>
                </div>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-extrabold text-slate-900 text-base">{order.orderNumber}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            order.status === 'Livrée' ? 'bg-emerald-100 text-emerald-800' :
                            order.status === 'En cours de livraison' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'Annulée' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                          }`}>{order.status}</span>
                        </div>
                        <div className="mt-2 text-sm text-slate-600 flex flex-wrap gap-x-6 gap-y-1">
                          <span className="flex items-center gap-1.5 font-medium text-slate-800"><User className="w-4 h-4 text-slate-400" />{order.customer?.fullName}</span>
                          <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-slate-400" />{order.customer?.phone}</span>
                          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" />{order.customer?.address}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="text-xs font-bold text-slate-500 uppercase">Statut :</label>
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800"
                        >
                          <option value="En attente">En attente</option>
                          <option value="En cours de livraison">En cours de livraison</option>
                          <option value="Livrée">Livrée</option>
                          <option value="Annulée">Annulée</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                            <span className="font-bold text-slate-900">{item.quantity}x</span>
                            <span>{item.name}</span>
                            <span className="text-slate-400">({formatPrice(item.price * item.quantity)})</span>
                          </div>
                        ))}
                      </div>
                      <div className="text-left sm:text-right bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                        <div className="text-xs text-slate-500">Paiement : <strong className="text-slate-800">{order.customer?.paymentMethod}</strong></div>
                        <div className={`text-lg font-extrabold mt-0.5 ${theme.text}`}>Total : {formatPrice(order.total)}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {adminTab === 'customize' && (
            <form onSubmit={handleSaveStoreSettings} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Identité & Apparence de votre Page</h3>
                <p className="text-sm text-slate-500">Ces modifications s'appliquent instantanément sur votre boutique en ligne.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Nom de la boutique</label>
                  <input type="text" required value={settingsForm.storeName} onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Devise affichée</label>
                  <select value={settingsForm.currency} onChange={(e) => setSettingsForm({ ...settingsForm, currency: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm">
                    <option value="FCFA">FCFA (XOF)</option>
                    <option value="€">Euro (€)</option>
                    <option value="$">Dollar ($)</option>
                    <option value="MAD">Dirham (MAD)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Slogan principal</label>
                <input type="text" required value={settingsForm.slogan} onChange={(e) => setSettingsForm({ ...settingsForm, slogan: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Message promotionnel en haut de page</label>
                <input type="text" value={settingsForm.promoBanner} onChange={(e) => setSettingsForm({ ...settingsForm, promoBanner: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Couleur principale de la boutique</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {Object.entries(THEME_PALETTES).map(([key, palette]) => {
                    const isSelected = settingsForm.themeColor === key;
                    return (
                      <button
                        type="button"
                        key={key}
                        onClick={() => setSettingsForm({ ...settingsForm, themeColor: key })}
                        className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                          isSelected ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-900/10' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full shrink-0 ${palette.primary.split(' ')[0]} flex items-center justify-center text-white`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                        <span className="text-xs font-bold text-slate-800">{palette.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Numéro WhatsApp / Téléphone</label>
                  <input type="text" value={settingsForm.whatsapp} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Ville / Adresse de la boutique</label>
                  <input type="text" value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button type="submit" className={`px-6 py-3 rounded-xl ${theme.primary} font-bold text-sm shadow-md`}>
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          )}
        </main>
      )}

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className={`w-5 h-5 ${theme.text}`} />
                <h3 className="font-extrabold text-lg text-slate-900">
                  {checkoutStep === 'cart' && `Votre Panier (${cartCount})`}
                  {checkoutStep === 'form' && 'Finaliser la commande'}
                  {checkoutStep === 'success' && 'Commande Confirmée'}
                </h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {checkoutStep === 'success' ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900">Merci pour votre achat !</h4>
                  <p className="text-sm text-slate-600 max-w-xs mx-auto">
                    Votre commande a bien été transmise à <strong>{storeSettings.storeName}</strong>. Nous vous contacterons très vite pour la livraison.
                  </p>
                  <button onClick={() => setIsCartOpen(false)} className={`px-6 py-3 rounded-xl ${theme.primary} font-bold text-sm`}>Continuer mes achats</button>
                </div>
              ) : checkoutStep === 'cart' ? (
                cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-600 font-semibold">Votre panier est vide</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center gap-3.5 p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                        <img src={item.imageUrl || PRESET_IMAGES[0].url} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-white shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-slate-900 truncate">{item.name}</h4>
                          <div className={`text-sm font-extrabold mt-0.5 ${theme.text}`}>{formatPrice(item.price * item.quantity)}</div>
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => updateCartQuantity(item.id, -1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700">-</button>
                            <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                            <button onClick={() => updateCartQuantity(item.id, 1)} className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700">+</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nom complet *</label>
                    <input type="text" required placeholder="Ex: Aminata Diop" value={customerForm.fullName} onChange={(e) => setCustomerForm({ ...customerForm, fullName: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Téléphone / WhatsApp *</label>
                    <input type="tel" required placeholder="Ex: 77 123 45 67" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Adresse de livraison *</label>
                    <textarea required rows={2} placeholder="Quartier, rue, point de repère..." value={customerForm.address} onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Mode de paiement</label>
                    <div className="grid grid-cols-1 gap-2">
                      {['Wave', 'Orange Money', 'Paiement à la livraison'].map(method => (
                        <label key={method} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
                          customerForm.paymentMethod === method ? 'border-slate-900 bg-slate-50 font-bold' : 'border-slate-200 text-slate-700'
                        }`}>
                          <span className="text-sm">{method}</span>
                          <input type="radio" name="paymentMethod" value={method} checked={customerForm.paymentMethod === method} onChange={(e) => setCustomerForm({ ...customerForm, paymentMethod: e.target.value })} />
                        </label>
                      ))}
                    </div>
                  </div>
                </form>
              )}
            </div>

            {cart.length > 0 && checkoutStep !== 'success' && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between text-base font-extrabold text-slate-900">
                  <span>Total à payer</span>
                  <span className={theme.text}>{formatPrice(cartTotal)}</span>
                </div>
                {checkoutStep === 'cart' ? (
                  <button onClick={() => setCheckoutStep('form')} className={`w-full py-3.5 rounded-xl ${theme.primary} font-bold text-sm shadow-md`}>Commander maintenant</button>
                ) : (
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setCheckoutStep('cart')} className="px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm">Retour</button>
                    <button type="submit" form="checkout-form" className={`flex-1 py-3 rounded-xl ${theme.primary} font-bold text-sm shadow-md`}>Confirmer la commande</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-extrabold text-slate-900">{editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}</h3>
              <button onClick={() => setIsProductModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nom du produit *</label>
                <input type="text" required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Prix ({storeSettings.currency}) *</label>
                  <input type="number" required min="0" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Stock disponible *</label>
                  <input type="number" required min="0" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Catégorie</label>
                <input type="text" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Lien de l'image (URL) ou choix rapide</label>
                <input type="url" value={productForm.imageUrl} onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm mb-2" />
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGES.map(img => (
                    <button type="button" key={img.label} onClick={() => setProductForm({ ...productForm, imageUrl: img.url })} className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${productForm.imageUrl === img.url ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Description courte</label>
                <textarea rows={3} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm" />
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm">Annuler</button>
                <button type="submit" className={`px-6 py-2.5 rounded-xl ${theme.primary} font-bold text-sm shadow-md`}>{editingProduct ? 'Mettre à jour' : 'Ajouter à la boutique'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="font-bold text-slate-800">{storeSettings.storeName} — {storeSettings.address}</div>
          <div>Contact WhatsApp : <span className="font-semibold text-slate-700">{storeSettings.whatsapp}</span></div>
        </div>
      </footer>
    </div>
  );
}
