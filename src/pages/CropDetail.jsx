import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../api';

export default function CropDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const buyer = JSON.parse(localStorage.getItem('buyer'));

  useEffect(() => {
    fetchCrop();
  }, [id]);

  const fetchCrop = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/crops/${id}`);
      setCrop(res.data.crop);
    } catch (err) {
      setError('Crop not found or unavailable');
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (quantity < 1 || quantity > crop.quantityKg) {
      setError(`Quantity must be between 1 and ${crop.quantityKg} kg`);
      return;
    }

    setError('');
    setOrderLoading(true);

    try {
      await api.post('/orders', {
        cropId: id,
        buyerId: buyer.id,
        quantityKg: Number(quantity),
        deliveryLocation,
        notes,
      });
      alert('Order placed successfully!');
      navigate('/myorders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (error || !crop) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl">
        {error || 'Crop not available'}
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Placeholder image area */}
            <div className="md:w-1/2 bg-gradient-to-br from-emerald-50 to-teal-100 h-64 md:h-auto flex items-center justify-center">
              <p className="text-emerald-700 text-lg font-medium">Crop Image</p>
            </div>

            <div className="p-6 md:p-10 md:w-1/2">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{crop.name}</h1>
              {crop.variety && <p className="text-lg text-gray-600 mb-4">Variety: {crop.variety}</p>}

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-sm text-gray-500">Available Quantity</p>
                  <p className="text-2xl font-bold text-emerald-700">{crop.quantityKg} kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Price</p>
                  <p className="text-2xl font-bold text-emerald-700">₹{crop.pricePerKg}/kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Harvest Date</p>
                  <p className="text-lg">{new Date(crop.harvestDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    Available
                  </span>
                </div>
              </div>

              {crop.description && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-gray-700">{crop.description}</p>
                </div>
              )}

              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold mb-4">Place Your Order</h3>

                {error && <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r">{error}</div>}

                <form onSubmit={handlePlaceOrder} className="space-y-5">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Quantity (kg) *</label>
                    <input
                      type="number"
                      min="1"
                      max={crop.quantityKg}
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Delivery Location</label>
                    <input
                      type="text"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="e.g. Bangalore, Karnataka"
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Additional Notes</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows="3"
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={orderLoading}
                    className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 disabled:opacity-50"
                  >
                    {orderLoading ? 'Placing Order...' : `Place Order (₹${(quantity * crop.pricePerKg).toFixed(2)})`}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}