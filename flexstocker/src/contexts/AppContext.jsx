import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  const [storages, setStorages] = useState(() => {
    const saved = localStorage.getItem('storages');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: language === 'ar' ? 'المخزن الرئيسي' : 'Main Warehouse', location: language === 'ar' ? 'الرياض' : 'Riyadh', capacity: 1000 },
      { id: 2, name: language === 'ar' ? 'مخزن الفرع' : 'Branch Store', location: language === 'ar' ? 'جدة' : 'Jeddah', capacity: 500 }
    ];
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('categories');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: language === 'ar' ? 'إلكترونيات' : 'Electronics' },
      { id: 2, name: language === 'ar' ? 'ملابس' : 'Clothing' },
      { id: 3, name: language === 'ar' ? 'أغذية' : 'Food' }
    ];
  });

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('items');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: language === 'ar' ? 'لابتوب' : 'Laptop', categoryId: 1, storageId: 1, quantity: 50, price: 999.99, sku: 'ELEC-001' },
      { id: 2, name: language === 'ar' ? 'قميص' : 'Shirt', categoryId: 2, storageId: 2, quantity: 200, price: 29.99, sku: 'CLTH-001' },
      { id: 3, name: language === 'ar' ? 'أرز' : 'Rice', categoryId: 3, storageId: 1, quantity: 500, price: 5.99, sku: 'FOOD-001' }
    ];
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('customers');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed', email: 'ahmed@example.com', phone: '+966501234567', address: language === 'ar' ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia' },
      { id: 2, name: language === 'ar' ? 'فاطمة علي' : 'Fatima Ali', email: 'fatima@example.com', phone: '+966502345678', address: language === 'ar' ? 'جدة، السعودية' : 'Jeddah, Saudi Arabia' }
    ];
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('sales');
    return saved ? JSON.parse(saved) : [
      { id: 1, customerId: 1, items: [{ itemId: 1, quantity: 2, price: 999.99 }], total: 1999.98, date: '2024-01-15', status: 'completed' },
      { id: 2, customerId: 2, items: [{ itemId: 2, quantity: 5, price: 29.99 }], total: 149.95, date: '2024-01-16', status: 'completed' },
      { id: 3, customerId: 1, items: [{ itemId: 3, quantity: 10, price: 5.99 }], total: 59.90, date: '2024-01-17', status: 'pending' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  useEffect(() => { localStorage.setItem('storages', JSON.stringify(storages)); }, [storages, language]);
  useEffect(() => { localStorage.setItem('categories', JSON.stringify(categories)); }, [categories, language]);
  useEffect(() => { localStorage.setItem('items', JSON.stringify(items)); }, [items, language]);
  useEffect(() => { localStorage.setItem('customers', JSON.stringify(customers)); }, [customers, language]);
  useEffect(() => { localStorage.setItem('sales', JSON.stringify(sales)); }, [sales]);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');

  const addStorage = (storage) => {
    setStorages([...storages, { ...storage, id: Date.now() }]);
  };

  const updateStorage = (id, updatedData) => {
    setStorages(storages.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteStorage = (id) => {
    setStorages(storages.filter(s => s.id !== id));
  };

  const addCategory = (category) => {
    setCategories([...categories, { ...category, id: Date.now() }]);
  };

  const addItem = (item) => {
    setItems([...items, { ...item, id: Date.now() }]);
  };

  const updateItem = (id, updatedData) => {
    setItems(items.map(i => i.id === id ? { ...i, ...updatedData } : i));
  };

  const deleteItem = (id) => {
    setItems(items.filter(i => i.id !== id));
  };

  const addCustomer = (customer) => {
    setCustomers([...customers, { ...customer, id: Date.now() }]);
  };

  const updateCustomer = (id, updatedData) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(c => c.id !== id));
  };

  const addSale = (sale) => {
    setSales([...sales, { ...sale, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
  };

  const updateSaleStatus = (id, status) => {
    setSales(sales.map(s => s.id === id ? { ...s, status } : s));
  };

  const getDashboardStats = () => {
    const totalSales = sales.filter(s => s.status === 'completed').reduce((sum, s) => sum + s.total, 0);
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const pendingOrders = sales.filter(s => s.status === 'pending').length;
    
    return {
      totalSales,
      totalItems,
      totalCustomers: customers.length,
      totalStorages: storages.length,
      pendingOrders,
      recentSales: sales.slice(-5).reverse()
    };
  };

  const value = {
    darkMode,
    language,
    storages,
    categories,
    items,
    customers,
    sales,
    toggleDarkMode,
    toggleLanguage,
    addStorage,
    updateStorage,
    deleteStorage,
    addCategory,
    addItem,
    updateItem,
    deleteItem,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    addSale,
    updateSaleStatus,
    getDashboardStats
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
