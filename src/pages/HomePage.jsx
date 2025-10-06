import React from 'react';
import { Car, Calendar, BookOpen, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const { state } = useStore();
  const navigate = useNavigate();
  const availableCars = state.cars.filter(c => c.available).length;
  const activeBookings = state.bookings.filter(b => b.status === 'active').length;
  const totalRevenue = state.bookings.reduce((sum, b) => sum + (b.totalCost || 0), 0);
  const recentBookings = state.bookings.slice(-3).reverse();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Dashboard Overview</h1>
          <p className="text-xl text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Car className="w-8 h-8 text-blue-600" />
              </div>
              <span className="text-4xl font-bold text-gray-800">{state.cars.length}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Total Fleet</h3>
            <p className="text-sm text-gray-500 mt-1">Cars in inventory</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-green-100 p-3 rounded-xl">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <span className="text-4xl font-bold text-gray-800">{availableCars}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Available Now</h3>
            <p className="text-sm text-gray-500 mt-1">Ready to rent</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-purple-100 p-3 rounded-xl">
                <BookOpen className="w-8 h-8 text-purple-600" />
              </div>
              <span className="text-4xl font-bold text-gray-800">{activeBookings}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Active Rentals</h3>
            <p className="text-sm text-gray-500 mt-1">Currently rented</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <span className="text-2xl">💰</span>
              </div>
              <span className="text-4xl font-bold text-gray-800">${totalRevenue}</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700">Total Revenue</h3>
            <p className="text-sm text-gray-500 mt-1">All time earnings</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <BookOpen className="w-6 h-6 mr-2 text-purple-600" />
              Recent Bookings
            </h2>
            <div className="space-y-3">
              {recentBookings.map(booking => {
                const car = state.cars.find(c => c.id === booking.carId);
                return (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{car?.image || '🚗'}</span>
                      <div>
                        <p className="font-semibold text-gray-800">{booking.customerName}</p>
                        <p className="text-sm text-gray-600">{car?.brand} {car?.model}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {booking.status}
                      </span>
                      <p className="text-sm text-gray-600 mt-1">${booking.totalCost}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Car className="w-6 h-6 mr-2 text-blue-600" />
              Available Cars
            </h2>
            <div className="space-y-3">
              {state.cars.filter(c => c.available).slice(0, 3).map(car => (
                <div key={car.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{car.image}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{car.brand} {car.model}</p>
                      <p className="text-sm text-gray-600">{car.year} • {car.color}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">${car.pricePerDay}/day</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button onClick={() => navigate('/cars')} className="bg-white/20 backdrop-blur-lg hover:bg-white/30 px-6 py-4 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-3 text-lg font-semibold border border-white/30">
              <Car className="w-6 h-6" />
              <span>Manage Fleet</span>
            </button>
            <button onClick={() => navigate('/bookings')} className="bg-white/20 backdrop-blur-lg hover:bg-white/30 px-6 py-4 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-3 text-lg font-semibold border border-white/30">
              <BookOpen className="w-6 h-6" />
              <span>View Bookings</span>
            </button>
            <button onClick={() => navigate('/cars')} className="bg-white/20 backdrop-blur-lg hover:bg-white/30 px-6 py-4 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-3 text-lg font-semibold border border-white/30">
              <Plus className="w-6 h-6" />
              <span>Add New Car</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}