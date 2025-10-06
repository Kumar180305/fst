import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, BookOpen } from 'lucide-react';
import { useStore, ADD_BOOKING, UPDATE_BOOKING, DELETE_BOOKING } from '../context/StoreContext';

export default function BookingsPage() {
  const { state, dispatch } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    carId: '', customerName: '', email: '', phone: '', startDate: '', endDate: '', status: 'active', totalCost: 0
  });

  const filteredBookings = filterStatus === 'all' ? state.bookings : state.bookings.filter(b => b.status === filterStatus);

  const calculateCost = (carId, startDate, endDate) => {
    const car = state.cars.find(c => c.id === carId);
    if (!car || !startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000*60*60*24));
    return days * car.pricePerDay;
  };

  const handleSubmit = () => {
    if (!formData.carId || !formData.customerName || !formData.email || !formData.phone || !formData.startDate || !formData.endDate) {
      alert('Please fill all fields');
      return;
    }
    const totalCost = calculateCost(formData.carId, formData.startDate, formData.endDate);
    const bookingData = { ...formData, totalCost };
    if (editingBooking) dispatch({ type: UPDATE_BOOKING, payload: { ...bookingData, id: editingBooking.id }});
    else dispatch({ type: ADD_BOOKING, payload: bookingData });
    resetForm();
  };

  const handleEdit = (booking) => { setEditingBooking(booking); setFormData(booking); setIsModalOpen(true); };
  const handleDelete = (id) => { if (window.confirm('Are you sure you want to delete this booking?')) dispatch({ type: DELETE_BOOKING, payload: id }); };
  const resetForm = () => { setFormData({ carId: '', customerName: '', email: '', phone: '', startDate: '', endDate: '', status: 'active', totalCost: 0 }); setEditingBooking(null); setIsModalOpen(false); };
  const getCarDetails = (carId) => state.cars.find(c=>c.id===carId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-4xl font-bold text-gray-800">Booking Management</h1><p className="text-gray-600 mt-1">Track and manage all car rentals</p></div>
          <button onClick={()=>setIsModalOpen(true)} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl"><Plus className="w-5 h-5" /><span className="ml-2">New Booking</span></button>
        </div>

        <div className="mb-6 flex items-center space-x-4"><span className="font-semibold">Filter by Status:</span>{['all','active','completed','cancelled'].map(s=>(
          <button key={s} onClick={()=>setFilterStatus(s)} className={`px-4 py-2 rounded-lg ${filterStatus===s ? 'bg-purple-600 text-white' : 'bg-white'}`}>{s.charAt(0).toUpperCase()+s.slice(1)}</button>
        ))}</div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">ID</th>
                  <th className="px-6 py-4 text-left font-bold">Car</th>
                  <th className="px-6 py-4 text-left font-bold">Customer</th>
                  <th className="px-6 py-4 text-left font-bold">Contact</th>
                  <th className="px-6 py-4 text-left font-bold">Dates</th>
                  <th className="px-6 py-4 text-left font-bold">Cost</th>
                  <th className="px-6 py-4 text-left font-bold">Status</th>
                  <th className="px-6 py-4 text-center font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking, index) => {
                  const car = getCarDetails(booking.carId);
                  return (
                    <tr key={booking.id} className={`${index%2===0?'bg-gray-50':'bg-white'} hover:bg-purple-50`}>
                      <td className="px-6 py-4 font-bold text-purple-600">#{booking.id}</td>
                      <td className="px-6 py-4">{car ? (<div className="flex items-center space-x-3"><span className="text-3xl">{car.image}</span><div><div className="font-bold">{car.brand} {car.model}</div><div className="text-sm text-gray-500">{car.year} • {car.color}</div></div></div>) : (<span className="text-gray-400">Car not found</span>)}</td>
                      <td className="px-6 py-4 font-semibold">{booking.customerName}</td>
                      <td className="px-6 py-4"><div className="text-sm text-gray-600">{booking.email}</div><div className="text-sm text-gray-600">{booking.phone}</div></td>
                      <td className="px-6 py-4"><div className="text-sm font-medium">{booking.startDate}</div><div className="text-sm text-gray-600">to {booking.endDate}</div></td>
                      <td className="px-6 py-4"><span className="text-lg font-bold text-green-600">${booking.totalCost}</span></td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-sm font-bold ${booking.status==='active'?'bg-green-100 text-green-700':booking.status==='completed'?'bg-blue-100 text-blue-700':'bg-red-100 text-red-700'}`}>{booking.status.toUpperCase()}</span></td>
                      <td className="px-6 py-4"><div className="flex items-center justify-center space-x-2"><button onClick={()=>handleEdit(booking)} className="bg-yellow-500 p-2 rounded-lg text-white"><Edit2 className="w-4 h-4" /></button><button onClick={()=>handleDelete(booking.id)} className="bg-red-500 p-2 rounded-lg text-white"><Trash2 className="w-4 h-4" /></button></div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {filteredBookings.length===0 && <div className="text-center py-16"><BookOpen className="w-16 h-16 mx-auto text-gray-400" /><p className="text-xl text-gray-600">No bookings found.</p></div>}

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">{editingBooking ? 'Edit Booking' : 'Create New Booking'}</h2>
                <button onClick={resetForm}><X className="w-6 h-6" /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Select Car</label>
                  <select value={formData.carId} onChange={(e)=>setFormData({...formData, carId: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg">
                    <option value="">Choose a car...</option>
                    {state.cars.map(car=>(
                      <option key={car.id} value={car.id}>{car.image} {car.brand} {car.model} - ${car.pricePerDay}/day</option>
                    ))}
                  </select>
                </div>

                <div><label className="block text-sm font-semibold mb-2">Customer Name</label><input value={formData.customerName} onChange={(e)=>setFormData({...formData, customerName: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Email</label><input type="email" value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Phone</label><input value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Start Date</label><input type="date" value={formData.startDate} onChange={(e)=>setFormData({...formData, startDate: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">End Date</label><input type="date" value={formData.endDate} onChange={(e)=>setFormData({...formData, endDate: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>

                <div><label className="block text-sm font-semibold mb-2">Status</label><select value={formData.status} onChange={(e)=>setFormData({...formData, status: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg"><option value="active">Active</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select></div>

                {formData.carId && formData.startDate && formData.endDate && (<div className="bg-green-50 border-2 border-green-200 rounded-lg p-4"><div className="text-sm text-gray-600 mb-1">Estimated Total Cost:</div><div className="text-3xl font-bold text-green-600">${calculateCost(formData.carId, formData.startDate, formData.endDate)}</div></div>)}

                <div className="flex space-x-3 pt-4"><button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg">{editingBooking ? 'Update Booking' : 'Create Booking'}</button><button onClick={resetForm} className="flex-1 bg-gray-300 px-4 py-3 rounded-lg">Cancel</button></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}