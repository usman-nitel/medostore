import React, { useState } from 'react';
import { ShoppingCart, Search, X, Plus, Edit2, Trash2, Eye, Package, TrendingUp, Users, DollarSign, Star, MessageCircle, Clock, CheckCircle, Truck } from 'lucide-react';

const MedoMarketplace = () => {
  const [userRole, setUserRole] = useState('customer');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [orders, setOrders] = useState([
    { id: 1, date: '2026-01-15', total: 89.99, status: 'delivered', items: [{ name: 'Premium Wireless Headphones', quantity: 1, price: 89.99 }] },
    { id: 2, date: '2026-01-14', total: 54.98, status: 'shipping', items: [{ name: 'Organic Cotton T-Shirt', quantity: 2, price: 29.99 }] },
  ]);

  const [products, setProducts] = useState([
    { id: 1, name: 'Premium Wireless Headphones', price: 89.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 25, seller: 'TechZone', rating: 4.5, reviews: 128, isSponsored: true },
    { id: 2, name: 'Organic Cotton T-Shirt', price: 29.99, category: 'Fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', stock: 50, seller: 'FashionHub', rating: 4.8, reviews: 95 },
    { id: 3, name: 'Stainless Steel Water Bottle', price: 24.99, category: 'Home', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', stock: 100, seller: 'EcoLiving', rating: 4.6, reviews: 203, isSponsored: true },
    { id: 4, name: 'Yoga Mat Pro', price: 39.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', stock: 35, seller: 'FitLife', rating: 4.7, reviews: 156 },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '', price: '', category: 'Electronics', image: '', stock: '', seller: 'MyStore', isSponsored: false
  });

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const getCartTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  const getCartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      alert('Please fill in all required fields');
      return;
    }
    const product = {
      id: products.length + 1,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      image: newProduct.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      stock: parseInt(newProduct.stock),
      seller: newProduct.seller,
      rating: 4.5,
      reviews: 0,
      isSponsored: newProduct.isSponsored
    };
    setProducts([...products, product]);
    setNewProduct({ name: '', price: '', category: 'Electronics', image: '', stock: '', seller: 'MyStore', isSponsored: false });
    setShowAddProduct(false);
    alert('Product added successfully!');
  };

  const handleEditProduct = () => {
    if (!editingProduct.name || !editingProduct.price || !editingProduct.stock) {
      alert('Please fill in all required fields');
      return;
    }
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
    alert('Product updated successfully!');
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
      alert('Product deleted successfully!');
    }
  };

  const getOrderStatusIcon = (status) => {
    if (status === 'processing') return <Clock className="w-5 h-5 text-blue-500" />;
    if (status === 'shipping') return <Truck className="w-5 h-5 text-orange-500" />;
    if (status === 'delivered') return <CheckCircle className="w-5 h-5 text-green-500" />;
    return <Package className="w-5 h-5 text-gray-500" />;
  };

  const getOrderStatusColor = (status) => {
    if (status === 'processing') return 'bg-blue-100 text-blue-700';
    if (status === 'shipping') return 'bg-orange-100 text-orange-700';
    if (status === 'delivered') return 'bg-green-100 text-green-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-slate-800 to-slate-900 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 onClick={() => setCurrentView('home')} className="text-2xl lg:text-3xl font-bold text-green-400 cursor-pointer">Medo Stores</h1>
            <div className="hidden lg:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg" />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="hidden lg:flex items-center space-x-4">
                  <button onClick={() => setCurrentView(userRole === 'seller' ? 'dashboard' : 'home')} className="text-white hover:text-green-400">
                    {userRole === 'seller' ? 'Dashboard' : 'Browse'}
                  </button>
                  {userRole === 'customer' && <button onClick={() => setCurrentView('orders')} className="text-white hover:text-green-400">My Orders</button>}
                  <button onClick={() => setUserRole(userRole === 'seller' ? 'customer' : 'seller')} className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm">
                    Switch to {userRole === 'seller' ? 'Customer' : 'Seller'}
                  </button>
                  <button onClick={() => { setIsLoggedIn(false); setCurrentView('home'); }} className="text-white hover:text-green-400">Logout</button>
                </div>
              ) : (
                <button onClick={() => setShowAuthModal(true)} className="hidden lg:block px-4 py-2 bg-green-500 text-white rounded-lg">Login</button>
              )}
              <button onClick={() => setShowCart(true)} className="relative p-2 text-white">
                <ShoppingCart className="w-6 h-6" />
                {getCartCount() > 0 && <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{getCartCount()}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>

      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between mb-4">
              <h2 className="text-2xl font-bold">{authMode === 'login' ? 'Login' : 'Sign Up'}</h2>
              <button onClick={() => setShowAuthModal(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="space-y-4">
              <input type="email" className="w-full px-4 py-2 border rounded-lg" placeholder="Email" />
              <input type="password" className="w-full px-4 py-2 border rounded-lg" placeholder="Password" />
              {authMode === 'signup' && (
                <select onChange={(e) => setUserRole(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                  <option value="customer">Customer</option>
                  <option value="seller">Seller</option>
                </select>
              )}
              <button onClick={() => { setIsLoggedIn(true); setShowAuthModal(false); }} className="w-full bg-green-600 text-white py-3 rounded-lg">
                {authMode === 'login' ? 'Login' : 'Create Account'}
              </button>
              <p className="text-center text-sm">
                <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} className="text-green-600">{authMode === 'login' ? 'Sign Up' : 'Login'}</button>
              </p>
            </div>
          </div>
        </div>
      )}

      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" onClick={() => setShowCart(false)}>
          <div className="bg-white w-full max-w-md h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Cart</h2>
                <button onClick={() => setShowCart(false)}><X className="w-6 h-6" /></button>
              </div>
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center space-x-4 border-b pb-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">{item.name}</h3>
                          <p className="text-green-600 font-bold">${item.price}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 border rounded">-</button>
                            <span className="text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 border rounded">+</button>
                          </div>
                        </div>
                        <button onClick={() => updateQuantity(item.id, 0)} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span className="text-green-600">${getCartTotal()}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <button onClick={() => {
                      const order = { id: orders.length + 1, date: new Date().toISOString().split('T')[0], total: parseFloat(getCartTotal()), status: 'processing', items: cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })) };
                      setOrders([order, ...orders]);
                      setCart([]);
                      setShowCart(false);
                      alert('Order placed! Check My Orders.');
                    }} className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium">Checkout</button>
                    <button onClick={() => {
                      const msg = cart.map(i => `${i.name} - Qty: ${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`).join('%0A');
                      window.open(`https://wa.me/2348001234567?text=Hello Medo Stores!%0A%0AI would like to place an order:%0A%0A${msg}%0A%0ATotal: $${getCartTotal()}`, '_blank');
                    }} className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg flex items-center justify-center space-x-2">
                      <MessageCircle className="w-5 h-5" /><span>Order via WhatsApp</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {(showAddProduct || editingProduct) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6">
              <div className="flex justify-between mb-4">
                <h2 className="text-2xl font-bold">{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
                <button onClick={() => { setShowAddProduct(false); setEditingProduct(null); }}><X className="w-6 h-6" /></button>
              </div>
              <div className="space-y-4">
                <input type="text" value={editingProduct ? editingProduct.name : newProduct.name} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, name: e.target.value}) : setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Product Name" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" value={editingProduct ? editingProduct.price : newProduct.price} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, price: e.target.value}) : setNewProduct({...newProduct, price: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Price" />
                  <input type="number" value={editingProduct ? editingProduct.stock : newProduct.stock} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, stock: e.target.value}) : setNewProduct({...newProduct, stock: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Stock" />
                </div>
                <select value={editingProduct ? editingProduct.category : newProduct.category} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, category: e.target.value}) : setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-2 border rounded-lg">
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Home">Home</option>
                  <option value="Sports">Sports</option>
                </select>
                <input type="text" value={editingProduct ? editingProduct.image : newProduct.image} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, image: e.target.value}) : setNewProduct({...newProduct, image: e.target.value})} className="w-full px-4 py-2 border rounded-lg" placeholder="Image URL" />
                <div className="flex items-center space-x-2">
                  <input type="checkbox" checked={editingProduct ? editingProduct.isSponsored : newProduct.isSponsored} onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, isSponsored: e.target.checked}) : setNewProduct({...newProduct, isSponsored: e.target.checked})} className="w-4 h-4" />
                  <label className="text-sm">Sponsor this product</label>
                </div>
                <div className="flex space-x-3">
                  <button onClick={() => { setShowAddProduct(false); setEditingProduct(null); }} className="flex-1 px-6 py-3 border-2 rounded-lg">Cancel</button>
                  <button onClick={editingProduct ? handleEditProduct : handleAddProduct} className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg">{editingProduct ? 'Update' : 'Add'}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedProduct && !editingProduct && !showAddProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full">
            <div className="p-6">
              <div className="flex justify-between mb-4">
                <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                <button onClick={() => setSelectedProduct(null)}><X className="w-6 h-6" /></button>
              </div>
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-64 object-cover rounded-lg mb-6" />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-green-600">${selectedProduct.price}</span>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1">{selectedProduct.rating} ({selectedProduct.reviews} reviews)</span>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <p className="mb-2"><strong>Seller:</strong> {selectedProduct.seller}</p>
                  <p className="mb-2"><strong>Category:</strong> {selectedProduct.category}</p>
                  <p><strong>Stock:</strong> {selectedProduct.stock} available</p>
                </div>
                <div className="flex space-x-3 pt-4">
                  <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg">Add to Cart</button>
                  <button onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setShowCart(true); }} className="flex-1 px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentView === 'home' && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-2xl p-8 mb-8 text-white shadow-xl">
            <h2 className="text-3xl font-bold mb-2">Welcome to Medo Stores</h2>
            <p className="mb-4">Discover amazing products from trusted sellers</p>
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Shop by Category</h3>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat.toLowerCase())} className={`px-4 py-2 rounded-lg font-medium ${selectedCategory === cat.toLowerCase() ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' : 'bg-white border'}`}>{cat}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition border">
                {product.isSponsored && <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs px-3 py-1">SPONSORED</div>}
                <div className="p-4">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                  <h3 className="font-semibold mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{product.seller}</p>
                  <div className="flex items-center mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm ml-1">{product.rating}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    <span className="text-sm text-gray-500">{product.stock} left</span>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setSelectedProduct(product)} className="flex-1 px-4 py-2 border-2 border-green-500 text-green-600 rounded-lg">View</button>
                    <button onClick={() => addToCart(product)} className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg">Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {currentView === 'orders' && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h2 className="text-3xl font-bold mb-6">My Orders</h2>
          {orders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-white rounded-xl shadow-md p-6 border">
                  <div className="flex justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg">Order #{order.id}</h3>
                      <p className="text-sm text-gray-500">{order.date}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getOrderStatusIcon(order.status)}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getOrderStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm mb-2">
                        <span>{item.name} x{item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
                      <span>Total</span>
                      <span className="text-green-600">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {currentView === 'dashboard' && isLoggedIn && userRole === 'seller' && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h2 className="text-3xl font-bold mb-6">Seller Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
              <Package className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold">{products.length}</div>
              <p>Products</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
              <TrendingUp className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold">24</div>
              <p>Orders</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
              <DollarSign className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold">$2,847</div>
              <p>Revenue</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
              <Users className="w-8 h-8 mb-2" />
              <div className="text-3xl font-bold">2</div>
              <p>Active Ads</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border">
            <div className="flex justify-between mb-6">
              <h3 className="text-xl font-bold">Your Products</h3>
              <button onClick={() => setShowAddProduct(true)} className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg flex items-center space-x-2">
                <Plus className="w-5 h-5" /><span>Add Product</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Product</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Price</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Stock</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">{product.name}</td>
                      <td className="px-4 py-3 font-bold text-green-600">${product.price}</td>
                      <td className="px-4 py-3">{product.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex space-x-2">
                          <button onClick={() => setEditingProduct(product)} className="p-2 hover:bg-blue-100 rounded"><Edit2 className="w-4 h-4 text-blue-500" /></button>
                          <button onClick={() => handleDeleteProduct(product.id)} className="p-2 hover:bg-red-100 rounded"><Trash2 className="w-4 h-4 text-red-500" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedoMarketplace;
