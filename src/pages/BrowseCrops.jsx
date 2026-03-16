import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CropCard from '../components/CropCard';
import api from '../api';

// Simple debounce utility
const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export default function BrowseCrops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/crops/available');
      setCrops(res.data.crops || []);
    } catch (err) {
      console.error('Failed to fetch available crops:', err);
      setError('Unable to load crops right now. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Debounced search handler
  const debouncedSetSearch = useCallback(
    debounce((value) => setSearchTerm(value), 350),
    []
  );

  const handleSearchChange = (e) => {
    debouncedSetSearch(e.target.value);
  };

  const filteredCrops = crops.filter((crop) =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (crop.variety && crop.variety.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const SkeletonCard = () => (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-5 space-y-3">
        <div className="h-6 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-10 bg-gray-300 rounded mt-4"></div>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header + Search + Refresh */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">Available Crops</h1>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search by crop name or variety..."
              onChange={handleSearchChange}
              className="w-full sm:w-72 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />

            <button
              onClick={fetchCrops}
              disabled={loading}
              className="px-5 py-3 bg-emerald-100 text-emerald-700 rounded-lg font-medium hover:bg-emerald-200 transition disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r">
            {error}
          </div>
        )}

        {/* Content area */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredCrops.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow border border-gray-100">
            <div className="text-6xl mb-4">🌾</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">
              No crops found
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              {searchTerm
                ? `No results for "${searchTerm}". Try different keywords or clear the search.`
                : 'There are currently no available crops listed. Please check back later.'}
            </p>
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  document.querySelector('input').value = '';
                }}
                className="text-emerald-600 hover:text-emerald-800 font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {filteredCrops.map((crop) => (
              <Link
                key={crop._id}
                to={`/crop/${crop._id}`}
                className="block transform hover:scale-[1.02] transition-transform duration-200"
              >
                <CropCard crop={crop} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}