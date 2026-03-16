import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewForm, setReviewForm] = useState({
    orderId: null,
    rating: 0,
    comment: '',
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  const buyer = JSON.parse(localStorage.getItem('buyer'));

  useEffect(() => {
    if (buyer?.id) {
      fetchOrders();
    }
  }, [buyer]);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/orders/buyer/${buyer.id}`);
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error('Failed to load orders:', err);
      setError('Could not load your orders. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewClick = (order) => {
    setReviewForm({
      orderId: order._id,
      rating: 0,
      comment: '',
    });
  };

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (reviewForm.rating < 1 || reviewForm.rating > 5) {
      setError('Please select a rating between 1 and 5 stars');
      return;
    }

    setSubmittingReview(true);
    setError('');

    try {
      await api.post('/reviews', {
        orderId: reviewForm.orderId,
        buyerId: buyer.id,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment.trim(),
      });

      alert('Thank you! Your review has been submitted.');
      setReviewForm({ orderId: null, rating: 0, comment: '' });
      fetchOrders(); // refresh to hide review button if needed
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const cancelReview = () => {
    setReviewForm({ orderId: null, rating: 0, comment: '' });
    setError('');
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      accepted: 'bg-green-100 text-green-800 border-green-300',
      rejected: 'bg-red-100 text-red-800 border-red-300',
      delivered: 'bg-blue-100 text-blue-800 border-blue-300',
      cancelled: 'bg-gray-100 text-gray-800 border-gray-300',
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || 'bg-gray-100 text-gray-800'}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow text-center">
            <p className="text-xl text-gray-600 mb-4">You haven't placed any orders yet.</p>
            <p className="text-gray-500">
              Browse available crops and place your first order!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-100">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Crop</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Quantity</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Total</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Farmer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{order.crop?.name || '—'}</div>
                      {order.crop?.variety && (
                        <div className="text-sm text-gray-500">Variety: {order.crop.variety}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                      {order.quantityKg} kg
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium">
                      ₹{order.totalPrice?.toLocaleString() || '—'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{order.farmer?.name || '—'}</div>
                      <div className="text-sm text-gray-500">
                        {order.farmer?.phone || '—'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {order.status === 'delivered' && !order.reviewed && (
                        <button
                          onClick={() => handleReviewClick(order)}
                          className="text-emerald-600 hover:text-emerald-800 font-medium"
                        >
                          Give Review
                        </button>
                      )}
                      {order.status === 'delivered' && order.reviewed && (
                        <span className="text-gray-500 italic">Reviewed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Review Form Modal (simple inline version) */}
        {reviewForm.orderId && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Rate Your Experience</h3>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Rating (1–5 stars)</label>
                  <div className="flex space-x-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewForm((prev) => ({ ...prev, rating: star }))}
                        className={`text-3xl transition-transform ${
                          reviewForm.rating >= star
                            ? 'text-yellow-400 scale-110'
                            : 'text-gray-300 hover:text-yellow-300'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Your Comments (optional)</label>
                  <textarea
                    name="comment"
                    value={reviewForm.comment}
                    onChange={handleReviewChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="How was the quality, delivery, communication...?"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                  <button
                    type="button"
                    onClick={cancelReview}
                    className="flex-1 bg-gray-300 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}