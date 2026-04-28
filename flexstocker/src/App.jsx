import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Storages from './pages/Storages';
import Items from './pages/Items';
import Categories from './pages/Categories';
import Customers from './pages/Customers';
import Sales from './pages/Sales';
import Reports from './pages/Reports';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-300">
          <Sidebar />
          <main className="ml-64 flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/storages" element={<Storages />} />
              <Route path="/items" element={<Items />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
