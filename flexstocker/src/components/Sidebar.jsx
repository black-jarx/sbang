import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Warehouse, 
  Package, 
  Tags, 
  Users, 
  ShoppingCart, 
  FileText, 
  Settings,
  Moon,
  Sun,
  Globe
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../data/translations';

const Sidebar = () => {
  const { darkMode, language, toggleDarkMode, toggleLanguage } = useApp();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: t('nav.dashboard', language) },
    { path: '/storages', icon: Warehouse, label: t('nav.storages', language) },
    { path: '/items', icon: Package, label: t('nav.items', language) },
    { path: '/categories', icon: Tags, label: t('nav.categories', language) },
    { path: '/customers', icon: Users, label: t('nav.customers', language) },
    { path: '/sales', icon: ShoppingCart, label: t('nav.sales', language) },
    { path: '/reports', icon: FileText, label: t('nav.reports', language) },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-dark-card border-r border-gray-200 dark:border-dark-border h-screen fixed left-0 top-0 overflow-y-auto transition-colors duration-300">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
          {t('app.title', language)}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t('app.subtitle', language)}
        </p>
      </div>

      <nav className="px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-border'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-dark-border">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            <span className="text-sm">{darkMode ? t('theme.light', language) : t('theme.dark', language)}</span>
          </button>
        </div>
        <button
          onClick={toggleLanguage}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
        >
          <Globe className="w-5 h-5" />
          <span>{language === 'en' ? 'العربية' : 'English'}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
