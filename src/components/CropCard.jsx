// src/components/CropCard.jsx (buyer-frontend version)

import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function CropCard({ crop }) {
  const {
    _id,
    name,
    variety,
    quantityKg,
    pricePerKg,
    harvestDate,
    description,
    status,
    farmer,           // expected to be populated from /crops/available or /crops/:id
  } = crop;

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const statusColor = {
    available: 'bg-green-100 text-green-800 border-green-300',
    sold: 'bg-gray-100 text-gray-800 border-gray-300',
    hidden: 'bg-red-100 text-red-800 border-red-300',
    expired: 'bg-orange-100 text-orange-800 border-orange-300',
  }[status] || 'bg-gray-100 text-gray-800 border-gray-300';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-200 flex flex-col h-full">
      {/* Image / Placeholder */}
      <div className="h-48 bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center relative">
        <div className="text-center text-emerald-700">
          <svg
            className="w-20 h-20 mx-auto opacity-40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          <p className="mt-2 text-sm font-medium">Crop Photo</p>
        </div>

        {/* Status badge overlay */}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold border ${statusColor}`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>

      {/* Main content */}
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-1 line-clamp-2">{name}</h3>

        {variety && (
          <p className="text-sm text-gray-600 mb-3">Variety: {variety}</p>
        )}

        <div className="mt-2 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Price:</span>
            <span className="font-bold text-emerald-700">₹{pricePerKg}/kg</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Available:</span>
            <span className="font-medium">{quantityKg} kg</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Harvest:</span>
            <span className="text-gray-600">{formatDate(harvestDate)}</span>
          </div>
        </div>

        {/* Farmer info */}
        {farmer && (
          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-sm font-medium text-gray-700">
              Sold by: <span className="font-semibold">{farmer.name || 'Farmer'}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {farmer.village ? `${farmer.village}, ` : ''}
              {farmer.district ? `${farmer.district}, ` : ''}
              {farmer.state || 'Location not specified'}
            </p>
          </div>
        )}

        {description && (
          <p className="mt-4 text-gray-600 text-sm line-clamp-3">
            {description}
          </p>
        )}
      </div>

      {/* Action button */}
      <div className="px-5 py-5 bg-gray-50 border-t border-gray-100 mt-auto">
        <Link
          to={`/crop/${_id}`}
          className="block w-full bg-emerald-600 text-white text-center py-3 rounded-lg font-medium hover:bg-emerald-700 transition shadow-sm"
        >
          View Details & Place Order
        </Link>
      </div>
    </div>
  );
}

CropCard.propTypes = {
  crop: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    variety: PropTypes.string,
    quantityKg: PropTypes.number.isRequired,
    pricePerKg: PropTypes.number.isRequired,
    harvestDate: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.string.isRequired,
    farmer: PropTypes.shape({
      name: PropTypes.string,
      village: PropTypes.string,
      district: PropTypes.string,
      state: PropTypes.string,
    }),
  }).isRequired,
};