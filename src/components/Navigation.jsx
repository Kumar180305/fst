import React from 'react';
import { Car, Home, BookOpen } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export default function Navigation() {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: Home },
    { to: '/cars', label: 'Cars', icon: Car },
    { to: '/bookings', label: 'Bookings', icon: BookOpen },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <Car className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">CarRental Pro</div>
              <div className="text-xs text-indigo-100">Premium Car Rental Service</div>
            </div>
          </div>

          <div className="flex space-x-2">
            {navItems.map(item => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end
                  className={({ isActive }) => `flex items-center space-x-2 px-5 py-2.5 rounded-lg transition-all font-medium ${isActive ? 'bg-white text-indigo-600 shadow-lg scale-105' : 'hover:bg-white/20 hover:scale-105'}`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}