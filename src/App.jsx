import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Links from './pages/Links';
import CarouselPage from './pages/CarouselPage'; // ✅ NEW
import './index.css';

function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />

      <div className="main">
        {page === 'dashboard' && <Dashboard />}
        {page === 'links' && <Links />}
        {page === 'Motivation' && <CarouselPage />} {/* ✅ NEW */}
      </div>
    </div>
  );
}

export default App;
