import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '', password: '', name: '', phone: '', city: '', state: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/buyer/register', formData);
      if (res.data.success) {
        alert('Registration successful! Please login.');
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center text-emerald-800 mb-8">Buyer Registration</h2>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Full Name *</label>
            <input name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Phone Number *</label>
            <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Username *</label>
            <input name="username" value={formData.username} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password *</label>
            <input name="password" type="password" value={formData.password} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">City</label>
            <input name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">State</label>
            <input name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-3 border rounded-lg" />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </div>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already registered? <Link to="/" className="text-emerald-600 hover:underline font-medium">Login here</Link>
        </p>
      </div>
    </div>
  );
}