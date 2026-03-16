import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseCrops from './pages/BrowseCrops';
import CropDetail from './pages/CropDetail';
import MyOrders from './pages/MyOrders';

function App() {
  const buyer = JSON.parse(localStorage.getItem('buyer'));

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={buyer ? <Navigate to="/browse" /> : <Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/browse" element={buyer ? <BrowseCrops /> : <Navigate to="/" />} />
          <Route path="/crop/:id" element={buyer ? <CropDetail /> : <Navigate to="/" />} />
          <Route path="/myorders" element={buyer ? <MyOrders /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;