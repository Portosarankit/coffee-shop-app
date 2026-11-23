import React, { useState, useEffect } from 'react';
import { 
  INITIAL_MENU, 
  INITIAL_ORDERS, 
  ADMIN_LABELS, 
  AdminMenuItem, 
  AdminOrder 
} from './adminData';

export const AdminDashboard: React.FC = () => {
  // Passcode / Demo Admin Gate state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('porto_admin_auth') === 'true';
  });
  const [pin, setPin] = useState<string>('');
  const [loginError, setLoginError] = useState<boolean>(false);

  // Language state: 'th' | 'en' | 'zh'
  const [lang, setLang] = useState<'th' | 'en' | 'zh'>('th');

  // Active tab: 'overview' | 'orders' | 'menu'
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'menu'>('overview');

  // Persistent Data state
  const [menuItems, setMenuItems] = useState<AdminMenuItem[]>(() => {
    const saved = localStorage.getItem('porto_admin_menu');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_MENU;
  });

  const [orders, setOrders] = useState<AdminOrder[]>(() => {
    const saved = localStorage.getItem('porto_admin_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_ORDERS;
  });

  // Order filters
  const [orderSearch, setOrderSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Menu Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<AdminMenuItem | null>(null);
  const [formNameTh, setFormNameTh] = useState<string>('');
  const [formNameEn, setFormNameEn] = useState<string>('');
  const [formNameZh, setFormNameZh] = useState<string>('');
  const [formCategory, setFormCategory] = useState<'coffee' | 'non-coffee' | 'bakery'>('coffee');
  const [formPrice, setFormPrice] = useState<string>('95');
  const [formImage, setFormImage] = useState<string>('');

  // Save to localStorage when state updates
  useEffect(() => {
    localStorage.setItem('porto_admin_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('porto_admin_orders', JSON.stringify(orders));
  }, [orders]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsAuthenticated(true);
      localStorage.setItem('porto_admin_auth', 'true');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('porto_admin_auth');
    setPin('');
  };

  // KPI Calculations
  const todayRevenue = orders
    .filter(o => o.status !== 'Completed' || true) // count all or completed revenue
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrdersCount = orders.length;
  const activeOrdersCount = orders.filter(o => o.status === 'Pending' || o.status === 'Preparing').length;
  const totalMenuCount = menuItems.length;

  const labels = ADMIN_LABELS[lang];

  // Order status update
  const updateOrderStatus = (orderId: string, newStatus: AdminOrder['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  // Menu toggle stock
  const toggleStock = (id: string) => {
    setMenuItems(prev => prev.map(m => m.id === id ? { ...m, inStock: !m.inStock } : m));
  };

  // Delete menu item
  const deleteMenuItem = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setMenuItems(prev => prev.filter(m => m.id !== id));
    }
  };

  // Open modal for add/edit
  const openAddModal = () => {
    setEditingItem(null);
    setFormNameTh('');
    setFormNameEn('');
    setFormNameZh('');
    setFormCategory('coffee');
    setFormPrice('95');
    setFormImage('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400');
    setIsModalOpen(true);
  };

  const openEditModal = (item: AdminMenuItem) => {
    setEditingItem(item);
    setFormNameTh(item.nameTh);
    setFormNameEn(item.nameEn);
    setFormNameZh(item.nameZh);
    setFormCategory(item.category);
    setFormPrice(item.price.toString());
    setFormImage(item.image);
    setIsModalOpen(true);
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formPrice) || 0;
    if (editingItem) {
      setMenuItems(prev => prev.map(m => m.id === editingItem.id ? {
        ...m,
        nameTh: formNameTh,
        nameEn: formNameEn,
        nameZh: formNameZh,
        category: formCategory,
        price: priceNum,
        image: formImage || m.image
      } : m));
    } else {
      const newItem: AdminMenuItem = {
        id: Date.now().toString(),
        nameTh: formNameTh || 'เมนูใหม่',
        nameEn: formNameEn || 'New Item',
        nameZh: formNameZh || '新菜品',
        category: formCategory,
        price: priceNum,
        inStock: true,
        image: formImage || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400'
      };
      setMenuItems(prev => [newItem, ...prev]);
    }
    setIsModalOpen(false);
  };

  // If not authenticated, show PIN Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center p-4 font-sans">
        <div className="bg-white/80 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl shadow-2xl max-w-md w-full p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#1E3A8A] via-[#D4A373] to-[#1E3A8A]"></div>
          
          <div className="w-16 h-16 bg-[#1E3A8A]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#1E3A8A]">
            <span className="text-3xl">☕</span>
          </div>

          <h1 className="text-2xl font-bold text-[#1E1E1E] mb-2">Porto Coffee Admin</h1>
          <p className="text-sm text-stone-600 mb-8">{labels.pinPrompt}</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                maxLength={6}
                value={pin}
                onChange={e => setPin(e.target.value)}
                placeholder={labels.pinPlaceholder}
                className="w-full text-center text-2xl tracking-widest px-4 py-3 rounded-2xl border border-stone-300 focus:outline-none focus:border-[#1E3A8A] bg-[#F7F3EE]/50 text-[#1E1E1E]"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-red-500 text-xs font-semibold animate-shake">{labels.invalidPin}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#1E3A8A] hover:bg-[#152c6b] text-white font-bold py-3.5 rounded-2xl shadow-lg transition duration-200"
            >
              {labels.loginBtn}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
            <span>{labels.hint}</span>
            <div className="flex gap-1 bg-[#F7F3EE] p-1 rounded-xl border border-[#D4A373]/40">
              <button onClick={() => setLang('th')} className={`px-2 py-1 rounded-lg ${lang === 'th' ? 'bg-[#1E3A8A] text-white' : 'text-stone-700'}`}>TH</button>
              <button onClick={() => setLang('en')} className={`px-2 py-1 rounded-lg ${lang === 'en' ? 'bg-[#1E3A8A] text-white' : 'text-stone-700'}`}>EN</button>
              <button onClick={() => setLang('zh')} className={`px-2 py-1 rounded-lg ${lang === 'zh' ? 'bg-[#1E3A8A] text-white' : 'text-stone-700'}`}>ZH</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Filtered orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) || 
                          o.customerName.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#1E1E1E] flex flex-col font-sans">
      {/* Admin Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[#D4A373]/30 sticky top-0 z-40 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1E3A8A] text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-md">
            P
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#1E1E1E]">{labels.title}</h1>
            <p className="text-xs text-stone-500">{labels.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Trilingual Switcher */}
          <div className="flex bg-[#F7F3EE] p-1 rounded-xl border border-[#D4A373]/40 text-xs font-semibold">
            <button 
              onClick={() => setLang('th')} 
              className={`px-3 py-1.5 rounded-lg transition ${lang === 'th' ? 'bg-[#1E3A8A] text-white shadow' : 'text-stone-700 hover:text-black'}`}
            >
              TH
            </button>
            <button 
              onClick={() => setLang('en')} 
              className={`px-3 py-1.5 rounded-lg transition ${lang === 'en' ? 'bg-[#1E3A8A] text-white shadow' : 'text-stone-700 hover:text-black'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang('zh')} 
              className={`px-3 py-1.5 rounded-lg transition ${lang === 'zh' ? 'bg-[#1E3A8A] text-white shadow' : 'text-stone-700 hover:text-black'}`}
            >
              ZH
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold px-4 py-2 rounded-xl transition"
          >
            {labels.logoutBtn}
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl w-full mx-auto px-6 pt-6">
        <div className="flex bg-white/60 backdrop-blur-md p-1.5 rounded-2xl border border-[#D4A373]/30 gap-2 shadow-sm">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
              activeTab === 'overview' 
                ? 'bg-[#1E3A8A] text-white shadow-md' 
                : 'text-stone-600 hover:bg-white/80 hover:text-black'
            }`}
          >
            <span>📊</span> {labels.tabs.overview}
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 relative ${
              activeTab === 'orders' 
                ? 'bg-[#1E3A8A] text-white shadow-md' 
                : 'text-stone-600 hover:bg-white/80 hover:text-black'
            }`}
          >
            <span>🛒</span> {labels.tabs.orders}
            {activeOrdersCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                {activeOrdersCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
              activeTab === 'menu' 
                ? 'bg-[#1E3A8A] text-white shadow-md' 
                : 'text-stone-600 hover:bg-white/80 hover:text-black'
            }`}
          >
            <span>☕</span> {labels.tabs.menu}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto p-6 flex-1 space-y-6">
        
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/70 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-[#1E3A8A]/50 transition">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/10 rounded-full blur-2xl group-hover:bg-[#1E3A8A]/10 transition"></div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{labels.kpi.revenue}</p>
            <h3 className="text-3xl font-extrabold text-[#1E3A8A] mt-2">฿{todayRevenue.toLocaleString()}</h3>
            <div className="mt-4 flex items-center text-xs text-emerald-600 font-semibold gap-1">
              <span>↑ Live Sales</span>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-[#1E3A8A]/50 transition">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1E3A8A]/10 rounded-full blur-2xl"></div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{labels.kpi.orders}</p>
            <h3 className="text-3xl font-extrabold text-[#1E1E1E] mt-2">{totalOrdersCount}</h3>
            <div className="mt-4 flex items-center text-xs text-stone-600 font-semibold gap-1">
              <span>📋 Today's Total</span>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-[#1E3A8A]/50 transition">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{labels.kpi.active}</p>
            <h3 className="text-3xl font-extrabold text-amber-600 mt-2">{activeOrdersCount}</h3>
            <div className="mt-4 flex items-center text-xs text-amber-600 font-semibold gap-1">
              <span>⚡ Needs Attention</span>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-[#1E3A8A]/50 transition">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/20 rounded-full blur-2xl"></div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{labels.kpi.menuCount}</p>
            <h3 className="text-3xl font-extrabold text-[#1E3A8A] mt-2">{totalMenuCount}</h3>
            <div className="mt-4 flex items-center text-xs text-stone-600 font-semibold gap-1">
              <span>☕ Active Menu Items</span>
            </div>
          </div>
        </div>

        {/* Tab 1: Overview Dashboard Quick View */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-[#1E3A8A] mb-4 flex items-center gap-2">
                <span>⚡</span> {labels.tabs.orders} ({activeOrdersCount} Active)
              </h3>
              <div className="space-y-3">
                {orders.filter(o => o.status !== 'Completed').slice(0, 4).map(order => (
                  <div key={order.id} className="p-4 rounded-2xl bg-[#F7F3EE]/60 border border-[#D4A373]/20 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#1E3A8A]">{order.orderNumber}</span>
                        <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                          order.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                          order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1">{order.customerName} • ฿{order.total}</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="bg-[#1E3A8A] text-white text-xs px-3 py-1.5 rounded-xl font-bold hover:bg-[#152c6b] transition"
                    >
                      Manage
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-[#1E3A8A] mb-4 flex items-center gap-2">
                <span>☕</span> {labels.tabs.menu} Quick Status
              </h3>
              <div className="space-y-3">
                {menuItems.slice(0, 4).map(item => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#F7F3EE]/60 border border-[#D4A373]/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.nameEn} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <p className="text-sm font-bold text-[#1E1E1E]">{lang === 'th' ? item.nameTh : lang === 'zh' ? item.nameZh : item.nameEn}</p>
                        <p className="text-xs text-stone-500">฿{item.price}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-xl font-bold ${item.inStock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                      {item.inStock ? labels.menu.inStock : labels.menu.outOfStock}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Order Management */}
        {activeTab === 'orders' && (
          <div className="bg-white/80 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-[#1E1E1E]">{labels.orders.title}</h3>
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder={labels.orders.searchPlaceholder}
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A] bg-[#F7F3EE]/50 flex-1 sm:w-64"
                />
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A] bg-[#F7F3EE]/50 font-medium"
                >
                  <option value="All">{labels.orders.all}</option>
                  <option value="Pending">{labels.orders.pending}</option>
                  <option value="Preparing">{labels.orders.preparing}</option>
                  <option value="Ready">{labels.orders.ready}</option>
                  <option value="Completed">{labels.orders.completed}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOrders.length === 0 ? (
                <div className="col-span-full py-12 text-center text-stone-500">
                  <p className="text-lg">{labels.orders.empty}</p>
                </div>
              ) : (
                filteredOrders.map(order => (
                  <div key={order.id} className="bg-white border border-[#D4A373]/30 rounded-3xl p-5 shadow-lg flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#1E3A8A]"></div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-extrabold text-[#1E3A8A] text-base">{order.orderNumber}</span>
                        <span className={`text-xs px-3 py-1 rounded-full font-bold shadow-sm ${
                          order.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                          order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'Ready' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-stone-600 mb-3">👤 {order.customerName}</p>

                      <div className="border-t border-b border-stone-100 py-3 my-2 space-y-2">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="text-xs text-stone-700 flex justify-between">
                            <div>
                              <span className="font-bold text-[#1E1E1E]">{it.quantity}x {lang === 'th' ? it.nameTh : it.nameEn}</span>
                              <div className="text-[11px] text-stone-500">
                                {labels.orders.sweetness} {it.sweetness} | {labels.orders.size} {it.size}
                                {it.addons && it.addons.length > 0 && ` | Add-ons: ${it.addons.join(', ')}`}
                              </div>
                            </div>
                            <span className="font-semibold text-stone-800">฿{it.price * it.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between font-bold text-sm text-[#1E1E1E] mt-2 mb-4">
                        <span>Total:</span>
                        <span className="text-[#1E3A8A] text-base">฿{order.total}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-bold text-stone-500 uppercase">{labels.orders.updateStatus}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Pending')}
                          className={`py-1.5 text-xs font-bold rounded-xl transition ${order.status === 'Pending' ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
                        >
                          Pending
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Preparing')}
                          className={`py-1.5 text-xs font-bold rounded-xl transition ${order.status === 'Preparing' ? 'bg-blue-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
                        >
                          Preparing
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Ready')}
                          className={`py-1.5 text-xs font-bold rounded-xl transition ${order.status === 'Ready' ? 'bg-purple-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
                        >
                          Ready
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'Completed')}
                          className={`py-1.5 text-xs font-bold rounded-xl transition ${order.status === 'Completed' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
                        >
                          Completed
                        </button>
                      </div>
                    </div>

                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Menu Management */}
        {activeTab === 'menu' && (
          <div className="bg-white/80 backdrop-blur-xl border border-[#D4A373]/30 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-[#1E1E1E]">{labels.menu.title}</h3>
              <button
                onClick={openAddModal}
                className="bg-[#1E3A8A] hover:bg-[#152c6b] text-white font-bold px-5 py-2.5 rounded-2xl shadow-lg transition duration-200 flex items-center gap-2 text-sm"
              >
                <span>+</span> {labels.menu.addBtn}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuItems.map(item => (
                <div key={item.id} className="bg-white border border-[#D4A373]/30 rounded-3xl overflow-hidden shadow-lg flex flex-col justify-between group hover:border-[#1E3A8A]/50 transition">
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img 
                      src={item.image} 
                      alt={item.nameEn} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                    />
                    <div className="absolute top-3 right-3">
                      <button
                        onClick={() => toggleStock(item.id)}
                        className={`text-xs px-3 py-1 rounded-full font-bold shadow-md transition ${
                          item.inStock ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                        }`}
                      >
                        {item.inStock ? labels.menu.inStock : labels.menu.outOfStock}
                      </button>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A373] bg-[#F7F3EE] px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-base text-[#1E1E1E] mt-1">{item.nameTh}</h4>
                      <p className="text-xs text-stone-500">{item.nameEn} / {item.nameZh}</p>
                      <p className="text-lg font-extrabold text-[#1E3A8A] mt-2">฿{item.price}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-stone-100">
                      <button
                        onClick={() => openEditModal(item)}
                        className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold py-2 rounded-xl transition"
                      >
                        {labels.menu.editBtn}
                      </button>
                      <button
                        onClick={() => deleteMenuItem(item.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold px-3 py-2 rounded-xl transition"
                      >
                        {labels.menu.deleteBtn}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* Menu Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-[#D4A373]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <h3 className="text-xl font-bold text-[#1E3A8A] mb-6">
              {editingItem ? labels.menu.modalEdit : labels.menu.modalAdd}
            </h3>

            <form onSubmit={handleSaveMenu} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.nameTh}</label>
                  <input
                    type="text"
                    required
                    value={formNameTh}
                    onChange={e => setFormNameTh(e.target.value)}
                    placeholder="เช่น ลาเต้เย็น"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.nameEn}</label>
                  <input
                    type="text"
                    required
                    value={formNameEn}
                    onChange={e => setFormNameEn(e.target.value)}
                    placeholder="e.g. Iced Latte"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.nameZh}</label>
                  <input
                    type="text"
                    required
                    value={formNameZh}
                    onChange={e => setFormNameZh(e.target.value)}
                    placeholder="e.g. 冰拿铁"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.category}</label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A] bg-white font-medium"
                  >
                    <option value="coffee">Coffee</option>
                    <option value="non-coffee">Non-Coffee</option>
                    <option value="bakery">Bakery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.price}</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={e => setFormPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-600 mb-1">{labels.menu.imageUrl}</label>
                <input
                  type="url"
                  required
                  value={formImage}
                  onChange={e => setFormImage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-bold text-sm hover:bg-stone-50 transition"
                >
                  {labels.menu.cancel}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#152c6b] text-white font-bold text-sm shadow-md transition"
                >
                  {labels.menu.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
