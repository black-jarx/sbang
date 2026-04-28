import { useState } from 'react';
import { Download, FileText, TrendingUp, Package } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useApp } from '../contexts/AppContext';
import { t } from '../data/translations';

const Reports = () => {
  const { language, sales, items, customers } = useApp();
  const [activeTab, setActiveTab] = useState('sales');

  const salesByDate = sales.reduce((acc, sale) => {
    acc[sale.date] = (acc[sale.date] || 0) + sale.total;
    return acc;
  }, {});

  const salesChartData = Object.entries(salesByDate).map(([date, total]) => ({ name: date, total }));

  const statusData = [
    { name: t('sales.completed', language), value: sales.filter(s => s.status === 'completed').length, color: '#22c55e' },
    { name: t('sales.pending', language), value: sales.filter(s => s.status === 'pending').length, color: '#eab308' },
    { name: t('sales.cancelled', language), value: sales.filter(s => s.status === 'cancelled').length, color: '#ef4444' }
  ];

  const categoryData = items.reduce((acc, item) => {
    acc[item.categoryId] = (acc[item.categoryId] || 0) + item.quantity;
    return acc;
  }, {});

  const COLORS = ['#0ea5e9', '#8b5cf6', '#f97316', '#22c55e', '#ec4899'];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('reports.title', language)}</h1>

      <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-dark-border">
        <button onClick={() => setActiveTab('sales')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'sales' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>
          {t('reports.salesReport', language)}
        </button>
        <button onClick={() => setActiveTab('inventory')}
          className={`pb-2 px-4 font-medium transition-colors ${activeTab === 'inventory' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'}`}>
          {t('reports.inventoryReport', language)}
        </button>
      </div>

      {activeTab === 'sales' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-200 dark:border-dark-border">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />{t('dashboard.salesTrend', language)}
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="total" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-200 dark:border-dark-border">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />{t('sales.status', language)}
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name}: ${value}`}>
                    {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-5 h-5" />{t('reports.exportPDF', language)}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-5 h-5" />{t('reports.exportExcel', language)}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-200 dark:border-dark-border">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-600" />Items by Category
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={Object.entries(categoryData).map(([id, qty]) => ({ name: `Category ${id}`, quantity: qty }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="quantity" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm border border-gray-200 dark:border-dark-border">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Inventory Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-600 dark:text-blue-400">Total Products</p>
                <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">{items.length}</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">Total Quantity</p>
                <p className="text-2xl font-bold text-green-800 dark:text-green-200">{items.reduce((sum, i) => sum + i.quantity, 0)}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-purple-600 dark:text-purple-400">Total Value</p>
                <p className="text-2xl font-bold text-purple-800 dark:text-purple-200">${items.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
