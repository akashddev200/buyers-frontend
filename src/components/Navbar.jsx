import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const buyer = JSON.parse(localStorage.getItem('buyer'));

  const handleLogout = () => {
    localStorage.removeItem('buyer');
    navigate('/');
  };

  if (!buyer) return null;

  return (
    <nav className="bg-emerald-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/browse" className="font-bold text-xl">
            Farmer Harvest Connect – Buyer
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/browse" className="hover:text-emerald-200 transition">
              Browse Crops
            </Link>
            <Link to="/myorders" className="hover:text-emerald-200 transition">
              My Orders
            </Link>

            <div className="flex items-center space-x-3">
              <span className="text-emerald-100">{buyer.name || buyer.username}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}