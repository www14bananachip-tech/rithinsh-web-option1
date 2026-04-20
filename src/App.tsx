import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoldRateProvider } from './context/GoldRateContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/AdminDashboard';
import CustomOrder from './pages/CustomOrder';
import BookAppointment from './pages/BookAppointment';
import LeadPopup from './components/home/LeadPopup';
import AIWidget from './components/common/AIWidget';

export default function App() {
  return (
    <GoldRateProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/custom-order" element={<CustomOrder />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
        </Routes>
        <LeadPopup />
        <AIWidget />
      </Router>
    </GoldRateProvider>
  );
}
