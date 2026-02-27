import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Reservation from './pages/Reservation';
import Contact from './pages/Contact';
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';
import ManageDishes from './admin/ManageDishes';
import ManageReservations from './admin/ManageReservations';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/menu" element={<><Navbar /><Menu /><Footer /></>} />
        <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
        <Route path="/reservation" element={<><Navbar /><Reservation /><Footer /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />

        {/* Routes admin */}
        <Route path="/admin" element={<Login />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/dishes" element={<ProtectedRoute><ManageDishes /></ProtectedRoute>} />
        <Route path="/admin/reservations" element={<ProtectedRoute><ManageReservations /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;