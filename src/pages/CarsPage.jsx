import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X, Car } from 'lucide-react';
import { useStore, ADD_CAR, UPDATE_CAR, DELETE_CAR } from '../context/StoreContext';

export default function CarsPage() {
  const { state, dispatch } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    brand: '', model: '', year: '', pricePerDay: '', available: true, image: '🚗', color: ''
  });

  const filteredCars = state.cars.filter(car =>
    car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.color.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = () => {
    if (!formData.brand || !formData.model || !formData.year || !formData.pricePerDay || !formData.color) {
      alert('Please fill all fields');
      return;
    }
    if (editingCar) {
      dispatch({ type: UPDATE_CAR, payload: { ...formData, id: editingCar.id } });
    } else {
      dispatch({ type: ADD_CAR, payload: formData });
    }
    resetForm();
  };

  const handleEdit = (car) => {
    setEditingCar(car);
    setFormData(car);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      dispatch({ type: DELETE_CAR, payload: id });
    }
  };

  const resetForm = () => {
    setFormData({ brand: '', model: '', year: '', pricePerDay: '', available: true, image: '🚗', color: '' });
    setEditingCar(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Fleet Management</h1>
            <p className="text-gray-600 mt-1">Manage your car inventory</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl">
            <Plus className="w-5 h-5" />
            <span className="ml-2">Add New Car</span>
          </button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search by brand, model, or color..." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <div key={car.id} className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-8 text-center relative">
                <span className="text-7xl">{car.image}</span>
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${car.available ? 'bg-green-400 text-green-900' : 'bg-red-400 text-red-900'}`}>
                  {car.available ? 'AVAILABLE' : 'RENTED'}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold">{car.brand} {car.model}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between"><span className="text-gray-600">Year:</span><span className="font-semibold">{car.year}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Color:</span><span className="font-semibold">{car.color}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Price:</span><span className="font-bold text-green-600">${car.pricePerDay}/day</span></div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={()=>handleEdit(car)} className="flex-1 bg-yellow-500 text-white px-4 py-3 rounded-lg"><Edit2 className="w-4 h-4 inline-block" /> <span className="ml-2">Edit</span></button>
                  <button onClick={()=>handleDelete(car.id)} className="flex-1 bg-red-500 text-white px-4 py-3 rounded-lg"><Trash2 className="w-4 h-4 inline-block" /> <span className="ml-2">Delete</span></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCars.length === 0 && <div className="text-center py-16"><Car className="w-16 h-16 mx-auto text-gray-400" /><p className="text-xl text-gray-600">No cars found.</p></div>}

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">{editingCar ? 'Edit Car' : 'Add New Car'}</h2>
                <button onClick={resetForm}><X className="w-6 h-6" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm font-semibold mb-2">Brand</label><input value={formData.brand} onChange={(e)=>setFormData({...formData, brand: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Model</label><input value={formData.model} onChange={(e)=>setFormData({...formData, model: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Year</label><input type="number" value={formData.year} onChange={(e)=>setFormData({...formData, year: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Color</label><input value={formData.color} onChange={(e)=>setFormData({...formData, color: e.target.value})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Price Per Day</label><input type="number" value={formData.pricePerDay} onChange={(e)=>setFormData({...formData, pricePerDay: Number(e.target.value)})} className="w-full px-4 py-3 border-2 rounded-lg" /></div>
                <div><label className="block text-sm font-semibold mb-2">Icon</label>
                  <div className="grid grid-cols-5 gap-2">
                    {['🚗','🚙','🚘','🚕','🚖'].map(icon=>(
                      <button key={icon} type="button" onClick={()=>setFormData({...formData, image: icon})} className={`text-3xl p-3 rounded-lg ${formData.image===icon?'border-blue-500 scale-105':'border-gray-200'}`}>{icon}</button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-2"><input type="checkbox" checked={formData.available} onChange={(e)=>setFormData({...formData, available: e.target.checked})} /> <label className="font-semibold">Available for Rent</label></div>
                <div className="flex space-x-2 pt-4"><button onClick={handleSubmit} className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-lg">{editingCar ? 'Update Car' : 'Add Car'}</button><button onClick={resetForm} className="flex-1 bg-gray-300 px-4 py-3 rounded-lg">Cancel</button></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}