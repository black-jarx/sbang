import { useState } from 'react';
import { Plus, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../data/translations';

const Sales = () => {
  const { language, sales, customers, items, addSale, updateSaleStatus } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ customerId: '', selectedItems: [], total: 0 });

  const handleSubmit = (e) => {
    e.preventDefault();
    const saleItems = formData.selectedItems.map(si => {
      const item = items.find(i => i.id === parseInt(si.itemId));
      return { itemId: parseInt(si.itemId), quantity: parseInt(si.quantity), price: item?.price || 0 };
    });
    const total = saleItems.reduce((sum, si) => sum + (si.price * si.quantity), 0);
    addSale({ customerId: parseInt(formData.customerId), items: saleItems, total, status: 'pending' });
    setShowModal(false);
    setFormData({ customerId: '', selectedItems: [], total: 0 });
  };

  const addSelectedItem = () => {
    setFormData({ ...formData, selectedItems: [...formData.selectedItems, { itemId: '', quantity: 1 }] });
  };

  const updateSelectedItem = (index, field, value) => {
    const updated = [...formData.selectedItems];
    updated[index][field] = value;
    setFormData({ ...formData, selectedItems: updated });
  };

  const removeSelectedItem = (index) => {
    const updated = formData.selectedItems.filter((_, i) => i !== index);
    setFormData({ ...formData, selectedItems: updated });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{t('sales.title', language)}</h1>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
          <Plus className="w-5 h-5" />{t('sales.newSale', language)}
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-xl shadow-sm border border-gray-200 dark:border-dark-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-dark-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.customer', language)}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.items', language)}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.total', language)}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.date', language)}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.status', language)}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{t('sales.actions', language)}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
            {sales.map((sale) => {
              const customer = customers.find(c => c.id === sale.customerId);
              return (
                <tr key={sale.id} className="hover:bg-gray-50 dark:hover:bg-dark-border">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">#{sale.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{customer?.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{sale.items.length} items</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-800 dark:text-white">${sale.total.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{sale.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      sale.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      sale.status === 'cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>{t(`sales.${sale.status}`, language)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      {sale.status === 'pending' && (
                        <>
                          <button onClick={() => updateSaleStatus(sale.id, 'completed')} className="text-green-600 hover:text-green-800"><CheckCircle className="w-4 h-4" /></button>
                          <button onClick={() => updateSaleStatus(sale.id, 'cancelled')} className="text-red-600 hover:text-red-800"><XCircle className="w-4 h-4" /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-dark-card rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">{t('sales.newSale', language)}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('sales.customer', language)}</label>
                <select required value={formData.customerId} onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500">
                  <option value="">Select Customer</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('sales.items', language)}</label>
                {formData.selectedItems.map((si, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <select value={si.itemId} onChange={(e) => updateSelectedItem(index, 'itemId', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500">
                      <option value="">Select Item</option>
                      {items.map(i => <option key={i.id} value={i.id}>{i.name} (${i.price})</option>)}
                    </select>
                    <input type="number" min="1" value={si.quantity} onChange={(e) => updateSelectedItem(index, 'quantity', e.target.value)}
                      className="w-20 px-3 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500" />
                    <button type="button" onClick={() => removeSelectedItem(index)} className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><XCircle className="w-4 h-4" /></button>
                  </div>
                ))}
                <button type="button" onClick={addSelectedItem} className="text-sm text-primary-600 hover:text-primary-700 font-medium">+ Add Item</button>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-border transition-colors">
                  {t('sales.cancelled', language)}
                </button>
                <button type="submit"
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  {t('storages.save', language)}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
