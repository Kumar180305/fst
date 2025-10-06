import React, { createContext, useContext, useReducer } from 'react';

// Action Types
export const ADD_CAR = 'ADD_CAR';
export const UPDATE_CAR = 'UPDATE_CAR';
export const DELETE_CAR = 'DELETE_CAR';
export const ADD_BOOKING = 'ADD_BOOKING';
export const UPDATE_BOOKING = 'UPDATE_BOOKING';
export const DELETE_BOOKING = 'DELETE_BOOKING';

const StoreContext = createContext();

const initialState = {
  cars: [
    { id: '1', brand: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 50, available: true, image: '🚗', color: 'Silver' },
    { id: '2', brand: 'Honda', model: 'Civic', year: 2022, pricePerDay: 45, available: true, image: '🚙', color: 'Blue' },
    { id: '3', brand: 'Tesla', model: 'Model 3', year: 2024, pricePerDay: 120, available: false, image: '🚘', color: 'Red' },
    { id: '4', brand: 'BMW', model: 'X5', year: 2023, pricePerDay: 95, available: true, image: '🚕', color: 'Black' }
  ],
  bookings: [
    { id: '1', carId: '3', customerName: 'John Doe', email: 'john@example.com', phone: '+1234567890', startDate: '2025-10-10', endDate: '2025-10-15', status: 'active', totalCost: 600 },
    { id: '2', carId: '1', customerName: 'Jane Smith', email: 'jane@example.com', phone: '+1987654321', startDate: '2025-10-08', endDate: '2025-10-12', status: 'completed', totalCost: 200 }
  ]
};

function appReducer(state, action) {
  switch (action.type) {
    case ADD_CAR:
      return { ...state, cars: [...state.cars, { ...action.payload, id: Date.now().toString() }] };
    case UPDATE_CAR:
      return { ...state, cars: state.cars.map(car => car.id === action.payload.id ? action.payload : car) };
    case DELETE_CAR:
      return { ...state, cars: state.cars.filter(car => car.id !== action.payload) };
    case ADD_BOOKING:
      return { ...state, bookings: [...state.bookings, { ...action.payload, id: Date.now().toString() }] };
    case UPDATE_BOOKING:
      return { ...state, bookings: state.bookings.map(b => b.id === action.payload.id ? action.payload : b) };
    case DELETE_BOOKING:
      return { ...state, bookings: state.bookings.filter(b => b.id !== action.payload) };
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}