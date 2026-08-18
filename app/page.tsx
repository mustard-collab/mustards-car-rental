'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export interface Car {
  id: string;
  brand: string;
  model: string;
  category: 'SUV' | 'Sedan' | 'Hatchback' | 'Crossover' | 'Pickup Truck';
  plate: string;
  dailyRate: number;
  image: string;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
}

const EXTENDED_FLEET: Car[] = [
  // --- TOYOTA ---
  { id: 'toy-1', brand: 'Toyota', model: 'Toyota Fortuner Legender', category: 'SUV', plate: 'KHI-901', dailyRate: 19000, image: '🚙', fuel: 'Diesel', transmission: 'Automatic' },
  { id: 'toy-2', brand: 'Toyota', model: 'Toyota Camry Hybrid', category: 'Sedan', plate: 'KHI-902', dailyRate: 16000, image: '🚗', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'toy-3', brand: 'Toyota', model: 'Toyota Yaris Hatchback', category: 'Hatchback', plate: 'KHI-903', dailyRate: 6500, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'toy-4', brand: 'Toyota', model: 'Toyota Corolla Cross', category: 'Crossover', plate: 'KHI-904', dailyRate: 13500, image: '🚙', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'toy-5', brand: 'Toyota', model: 'Toyota Hilux Revo Rocco', category: 'Pickup Truck', plate: 'KHI-905', dailyRate: 18500, image: '🛻', fuel: 'Diesel', transmission: 'Automatic' },

  // --- HONDA ---
  { id: 'hon-1', brand: 'Honda', model: 'Honda CR-V', category: 'SUV', plate: 'KHI-801', dailyRate: 17500, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hon-2', brand: 'Honda', model: 'Honda Civic RS Turbo', category: 'Sedan', plate: 'KHI-802', dailyRate: 12500, image: '🏎️', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hon-3', brand: 'Honda', model: 'Honda Fit / Jazz', category: 'Hatchback', plate: 'KHI-803', dailyRate: 6000, image: '🚘', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'hon-4', brand: 'Honda', model: 'Honda HR-V VTi-S', category: 'Crossover', plate: 'KHI-804', dailyRate: 11000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hon-5', brand: 'Honda', model: 'Honda Ridgeline AWD', category: 'Pickup Truck', plate: 'KHI-805', dailyRate: 19000, image: '🛻', fuel: 'Petrol', transmission: 'Automatic' },

  // --- BMW ---
  { id: 'bmw-1', brand: 'BMW', model: 'BMW X5 xDrive40i', category: 'SUV', plate: 'KHI-701', dailyRate: 35000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'bmw-2', brand: 'BMW', model: 'BMW 5 Series 530e', category: 'Sedan', plate: 'KHI-702', dailyRate: 28000, image: '🚗', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'bmw-3', brand: 'BMW', model: 'BMW 1 Series 118i', category: 'Hatchback', plate: 'KHI-703', dailyRate: 16000, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'bmw-4', brand: 'BMW', model: 'BMW X1 sDrive18i', category: 'Crossover', plate: 'KHI-704', dailyRate: 22000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'bmw-5', brand: 'BMW', model: 'BMW X7 M60i', category: 'SUV', plate: 'KHI-705', dailyRate: 48000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },

  // --- MERCEDES-BENZ ---
  { id: 'mb-1', brand: 'Mercedes-Benz', model: 'Mercedes-Benz G-Class G63', category: 'SUV', plate: 'KHI-601', dailyRate: 65000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'mb-2', brand: 'Mercedes-Benz', model: 'Mercedes-Benz E-Class E200', category: 'Sedan', plate: 'KHI-602', dailyRate: 32000, image: '🚗', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'mb-3', brand: 'Mercedes-Benz', model: 'Mercedes-Benz A-Class A200', category: 'Hatchback', plate: 'KHI-603', dailyRate: 18000, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'mb-4', brand: 'Mercedes-Benz', model: 'Mercedes-Benz GLA 250', category: 'Crossover', plate: 'KHI-604', dailyRate: 24000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'mb-5', brand: 'Mercedes-Benz', model: 'Mercedes-Benz X-Class 350d', category: 'Pickup Truck', plate: 'KHI-605', dailyRate: 27000, image: '🛻', fuel: 'Diesel', transmission: 'Automatic' },

  // --- AUDI ---
  { id: 'aud-1', brand: 'Audi', model: 'Audi Q7 55 TFSI', category: 'SUV', plate: 'KHI-501', dailyRate: 34000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'aud-2', brand: 'Audi', model: 'Audi A6 40 TFSI', category: 'Sedan', plate: 'KHI-502', dailyRate: 26000, image: '🚗', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'aud-3', brand: 'Audi', model: 'Audi A3 Sportback', category: 'Hatchback', plate: 'KHI-503', dailyRate: 15000, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'aud-4', brand: 'Audi', model: 'Audi Q3 Sportback 35 TFSI', category: 'Crossover', plate: 'KHI-504', dailyRate: 21000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'aud-5', brand: 'Audi', model: 'Audi Q8 e-tron', category: 'SUV', plate: 'KHI-505', dailyRate: 42000, image: '🚙', fuel: 'Electric', transmission: 'Automatic' },

  // --- HYUNDAI-KIA ---
  { id: 'hk-1', brand: 'Hyundai-Kia', model: 'Hyundai Santa Fe Hybrid', category: 'SUV', plate: 'KHI-401', dailyRate: 16500, image: '🚙', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'hk-2', brand: 'Hyundai-Kia', model: 'Hyundai Sonata 2.5', category: 'Sedan', plate: 'KHI-402', dailyRate: 11500, image: '🚗', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hk-3', brand: 'Hyundai-Kia', model: 'Kia Picanto AT', category: 'Hatchback', plate: 'KHI-403', dailyRate: 4500, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hk-4', brand: 'Hyundai-Kia', model: 'Kia Sportage FWD', category: 'Crossover', plate: 'KHI-404', dailyRate: 10500, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'hk-5', brand: 'Hyundai-Kia', model: 'Hyundai Santa Cruz Turbo', category: 'Pickup Truck', plate: 'KHI-405', dailyRate: 16000, image: '🛻', fuel: 'Petrol', transmission: 'Automatic' },

  // --- VOLKSWAGEN ---
  { id: 'vw-1', brand: 'Volkswagen', model: 'Volkswagen Touareg V6', category: 'SUV', plate: 'KHI-301', dailyRate: 26000, image: '🚙', fuel: 'Diesel', transmission: 'Automatic' },
  { id: 'vw-2', brand: 'Volkswagen', model: 'Volkswagen Passat TDI', category: 'Sedan', plate: 'KHI-302', dailyRate: 14000, image: '🚗', fuel: 'Diesel', transmission: 'Automatic' },
  { id: 'vw-3', brand: 'Volkswagen', model: 'Volkswagen Golf GTI', category: 'Hatchback', plate: 'KHI-303', dailyRate: 13500, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'vw-4', brand: 'Volkswagen', model: 'Volkswagen T-Roc R-Line', category: 'Crossover', plate: 'KHI-304', dailyRate: 12500, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'vw-5', brand: 'Volkswagen', model: 'Volkswagen Amarok V6 TDI', category: 'Pickup Truck', plate: 'KHI-305', dailyRate: 19500, image: '🛻', fuel: 'Diesel', transmission: 'Automatic' },

  // --- FORD ---
  { id: 'frd-1', brand: 'Ford', model: 'Ford Explorer ST', category: 'SUV', plate: 'KHI-201', dailyRate: 23000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'frd-2', brand: 'Ford', model: 'Ford Taurus Titanium', category: 'Sedan', plate: 'KHI-202', dailyRate: 14500, image: '🚗', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'frd-3', brand: 'Ford', model: 'Ford Focus ST Line', category: 'Hatchback', plate: 'KHI-203', dailyRate: 8500, image: '🚘', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'frd-4', brand: 'Ford', model: 'Ford Puma EcoBoost', category: 'Crossover', plate: 'KHI-204', dailyRate: 9500, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'frd-5', brand: 'Ford', model: 'Ford F-150 Raptor', category: 'Pickup Truck', plate: 'KHI-205', dailyRate: 36000, image: '🛻', fuel: 'Petrol', transmission: 'Automatic' },

  // --- NISSAN ---
  { id: 'nis-1', brand: 'Nissan', model: 'Nissan Patrol V8 Titanium', category: 'SUV', plate: 'KHI-101', dailyRate: 38000, image: '🚙', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'nis-2', brand: 'Nissan', model: 'Nissan Sunny / Altima', category: 'Sedan', plate: 'KHI-102', dailyRate: 7000, image: '🚗', fuel: 'Petrol', transmission: 'Automatic' },
  { id: 'nis-3', brand: 'Nissan', model: 'Nissan Note e-Power', category: 'Hatchback', plate: 'KHI-103', dailyRate: 5500, image: '🚘', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'nis-4', brand: 'Nissan', model: 'Nissan Kicks e-Power', category: 'Crossover', plate: 'KHI-104', dailyRate: 9000, image: '🚙', fuel: 'Hybrid', transmission: 'Automatic' },
  { id: 'nis-5', brand: 'Nissan', model: 'Nissan Navara PRO-4X', category: 'Pickup Truck', plate: 'KHI-105', dailyRate: 17500, image: '🛻', fuel: 'Diesel', transmission: 'Automatic' },

  // --- BYD ---
  { id: 'byd-1', brand: 'BYD', model: 'BYD Tang EV AWD', category: 'SUV', plate: 'KHI-051', dailyRate: 27000, image: '🚙', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'byd-2', brand: 'BYD', model: 'BYD Seal Premium AWD', category: 'Sedan', plate: 'KHI-052', dailyRate: 21000, image: '🚗', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'byd-3', brand: 'BYD', model: 'BYD Dolphin Long Range', category: 'Hatchback', plate: 'KHI-053', dailyRate: 8500, image: '🚘', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'byd-4', brand: 'BYD', model: 'BYD Atto 3 Superior', category: 'Crossover', plate: 'KHI-054', dailyRate: 14000, image: '🚙', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'byd-5', brand: 'BYD', model: 'BYD Shark Dual-Motor PHEV', category: 'Pickup Truck', plate: 'KHI-055', dailyRate: 24000, image: '🛻', fuel: 'Hybrid', transmission: 'Automatic' },

  // --- TESLA ---
  { id: 'tsl-1', brand: 'Tesla', model: 'Tesla Model X Plaid', category: 'SUV', plate: 'KHI-011', dailyRate: 45000, image: '🚙', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'tsl-2', brand: 'Tesla', model: 'Tesla Model S Plaid', category: 'Sedan', plate: 'KHI-012', dailyRate: 42000, image: '🚗', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'tsl-3', brand: 'Tesla', model: 'Tesla Model 3 Long Range', category: 'Sedan', plate: 'KHI-013', dailyRate: 22000, image: '🚗', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'tsl-4', brand: 'Tesla', model: 'Tesla Model Y Performance', category: 'Crossover', plate: 'KHI-014', dailyRate: 26000, image: '🚙', fuel: 'Electric', transmission: 'Automatic' },
  { id: 'tsl-5', brand: 'Tesla', model: 'Tesla Cybertruck Foundation', category: 'Pickup Truck', plate: 'KHI-015', dailyRate: 60000, image: '🛻', fuel: 'Electric', transmission: 'Automatic' },
];

export default function RentalApp() {
  const [activeTab, setActiveTab] = useState<'customer' | 'owner'>('customer');
  const [rentals, setRentals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Customer Fleet Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [customerSearch, setCustomerSearch] = useState<string>('');

  // Selected Booking Car
  const [selectedCar, setSelectedCar] = useState<Car>(EXTENDED_FLEET[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [totalDays, setTotalDays] = useState(2);
  const [startDate, setStartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Owner Panel State
  const [ownerPin, setOwnerPin] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    fetchRentals();
  }, []);

  async function fetchRentals() {
    setLoading(true);
    const { data, error } = await supabase
      .from('rentals')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setRentals(data);
    }
    setLoading(false);
  }

  async function handleCustomerBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!customerName || !customerPhone || !selectedCar) return;

    const rate = selectedCar.dailyRate;
    const days = Number(totalDays) || 1;
    const totalRev = rate * days;
    const today = new Date().toISOString().split('T')[0];

    const { error } = await supabase.from('rentals').insert([
      {
        customer_name: customerName,
        customer_phone: customerPhone,
        car_model: selectedCar.model,
        plate_number: selectedCar.plate,
        daily_rate: rate,
        total_days: days,
        total_revenue: totalRev,
        status: 'Booked',
        start_date: startDate || today,
        return_date: returnDate || today,
      },
    ]);

    if (error) {
      alert('Booking error: ' + error.message);
    } else {
      setBookingSuccess(true);
      setCustomerName('');
      setCustomerPhone('');
      fetchRentals();
      setTimeout(() => setBookingSuccess(false), 5000);
    }
  }

  async function handleStatusChange(id: string, newStatus: string) {
    const { error } = await supabase
      .from('rentals')
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) fetchRentals();
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    const { error } = await supabase.from('rentals').delete().eq('id', id);
    if (!error) fetchRentals();
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (ownerPin === '1234') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect Owner PIN. (Default PIN: 1234)');
    }
  }

  function exportToCSV() {
    if (rentals.length === 0) {
      alert('No rental data available to export.');
      return;
    }

    const headers = ['Customer Name', 'Phone', 'Vehicle', 'Plate #', 'Daily Rate', 'Days', 'Total Revenue', 'Status', 'Start Date', 'Return Date', 'Booked Date'];
    const rows = [
      headers.join(','),
      ...rentals.map((r) =>
        [
          `"${r.customer_name}"`,
          `"${r.customer_phone}"`,
          `"${r.car_model}"`,
          `"${r.plate_number}"`,
          r.daily_rate,
          r.total_days,
          r.total_revenue,
          `"${r.status}"`,
          r.start_date,
          r.return_date,
          `"${r.created_at}"`,
        ].join(',')
      ),
    ];

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Mustards_Rental_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Filter Customer Fleet Cards
  const displayedFleet = EXTENDED_FLEET.filter((car) => {
    const matchesCategory = selectedCategory === 'All' || car.category === selectedCategory;
    const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
    const matchesSearch =
      car.model.toLowerCase().includes(customerSearch.toLowerCase()) ||
      car.brand.toLowerCase().includes(customerSearch.toLowerCase()) ||
      car.category.toLowerCase().includes(customerSearch.toLowerCase());

    return matchesCategory && matchesBrand && matchesSearch;
  });

  // Filter Owner Table
  const filteredOwnerRentals = rentals.filter((r) => {
    const matchesSearch =
      r.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.car_model?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.plate_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.customer_phone?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'All' ? true : r.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const activeFleetCount = rentals.filter((r) => r.status === 'Active / On Road').length;
  const bookedCount = rentals.filter((r) => r.status === 'Booked').length;
  const totalRevenue = rentals.reduce((acc, r) => acc + (Number(r.total_revenue) || 0), 0);

  const categories = ['All', 'SUV', 'Sedan', 'Hatchback', 'Crossover', 'Pickup Truck'];
  const brands = ['All', 'BMW', 'Audi', 'Toyota', 'Volkswagen', 'Hyundai-Kia', 'Ford', 'Honda', 'Nissan', 'BYD', 'Mercedes-Benz', 'Tesla'];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      {/* Top App Header */}
      <header className="border-b border-slate-800 bg-slate-900/70 sticky top-0 backdrop-blur z-20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🚗</span>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight">Mustard's Rental Car Services</h1>
              <p className="text-xs text-slate-400">Karachi Premium Vehicle Booking & Fleet Operations</p>
            </div>
          </div>

          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('customer')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'customer'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              👤 Book a Vehicle
            </button>
            <button
              onClick={() => setActiveTab('owner')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'owner'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🔒 Owner Panel
            </button>
          </div>
        </div>
      </header>

      {/* CUSTOMER BOOKING PORTAL */}
      {activeTab === 'customer' && (
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          
          <div className="text-center space-y-2 mt-2">
            <h2 className="text-3xl font-extrabold text-white">Select Your Ride & Reserve Instantly</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              50+ premium vehicles across SUVs, Sedans, Pickups, and EVs. Transparent rates with zero hidden deposit fees.
            </p>
          </div>

          {bookingSuccess && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-2xl text-center text-sm font-semibold">
              🎉 Reservation confirmed! Our team will contact you on WhatsApp shortly to coordinate vehicle delivery.
            </div>
          )}

          {/* Filtering Controls */}
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-4">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold uppercase text-slate-400 mr-2">Category:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Brand Dropdown & Search */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2 flex-1">
                <span className="text-xs font-bold uppercase text-slate-400 whitespace-nowrap">Brand:</span>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500 w-full sm:w-48"
                >
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                placeholder="Search by model name or keyword..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500 w-full sm:w-72"
              />
            </div>
          </div>

          {/* Vehicle Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {displayedFleet.map((car) => {
              const isSelected = selectedCar.id === car.id;
              return (
                <div
                  key={car.id}
                  onClick={() => {
                    setSelectedCar(car);
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                  }}
                  className={`cursor-pointer rounded-2xl p-5 border transition flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-blue-500 shadow-xl ring-2 ring-blue-500 shadow-blue-500/10'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-3xl">{car.image}</span>
                      <span className="text-[11px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                        {car.plate}
                      </span>
                    </div>

                    <h3 className="font-bold text-white text-base leading-tight mt-1">{car.model}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{car.brand} • {car.category}</p>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-800">
                      <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{car.fuel}</span>
                      <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{car.transmission}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-baseline justify-between">
                    <div>
                      <span className="text-lg font-black text-emerald-400">Rs. {car.dailyRate.toLocaleString()}</span>
                      <span className="text-[10px] text-slate-500"> / day</span>
                    </div>
                    <button
                      className={`text-xs px-3 py-1.5 rounded-lg font-bold ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isSelected ? 'Selected ✓' : 'Select'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Booking Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-2xl mt-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{selectedCar.image}</span>
              <div>
                <h3 className="text-xl font-bold text-white">Reserve {selectedCar.model}</h3>
                <p className="text-xs text-slate-400">
                  Daily Rate: <strong className="text-emerald-400">Rs. {selectedCar.dailyRate.toLocaleString()}</strong> | Plate: {selectedCar.plate}
                </p>
              </div>
            </div>

            <form onSubmit={handleCustomerBooking} className="space-y-4 mt-6">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Tariq Mehmood"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp / Phone Number *</label>
                <input
                  type="tel"
                  placeholder="e.g. +92 300 1234567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                  required
                  suppressHydrationWarning
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Total Days</label>
                  <input
                    type="number"
                    min="1"
                    value={totalDays}
                    onChange={(e) => setTotalDays(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Pickup Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Return Date</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center mt-4">
                <div>
                  <span className="text-xs text-slate-400">Total Rental Cost</span>
                  <p className="text-2xl font-black text-emerald-400">
                    Rs. {(selectedCar.dailyRate * (Number(totalDays) || 1)).toLocaleString()}
                  </p>
                </div>
                <div className="text-right text-xs text-slate-400">
                  {totalDays} Days @ Rs. {selectedCar.dailyRate.toLocaleString()}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-blue-600/25"
              >
                Confirm Vehicle Reservation
              </button>
            </form>
          </div>
        </div>
      )}

      {/* OWNER DASHBOARD */}
      {activeTab === 'owner' && (
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          {!isAuthenticated ? (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md mx-auto text-center space-y-4 my-16 shadow-2xl">
              <div className="text-4xl">🔐</div>
              <h2 className="text-2xl font-bold text-white">Owner Portal Authentication</h2>
              <p className="text-xs text-slate-400">Enter administrative PIN to access financial records & fleet status.</p>
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  placeholder="PIN (Default: 1234)"
                  value={ownerPin}
                  onChange={(e) => setOwnerPin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-center tracking-widest text-lg text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 rounded-xl text-sm transition"
                >
                  Access Operations Portal
                </button>
              </form>
            </div>
          ) : (
            <>
              {/* Top Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white">Mustard's Rental Operations</h2>
                  <p className="text-xs text-slate-400">Manage client bookings, fleet status, and export tax summaries</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={exportToCSV}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
                  >
                    📥 Download CSV Report
                  </button>
                  <button
                    onClick={() => setIsAuthenticated(false)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20"
                  >
                    Lock Portal
                  </button>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">On The Road (Active)</p>
                  <p className="text-3xl font-black text-amber-400 mt-2">{activeFleetCount} Vehicles</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Upcoming Reservations</p>
                  <p className="text-3xl font-black text-blue-400 mt-2">{bookedCount} Bookings</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Gross Rental Volume</p>
                  <p className="text-3xl font-black text-emerald-400 mt-2">Rs. {totalRevenue.toLocaleString()}</p>
                </div>
              </div>

              {/* Table with Search & Status Filter */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                  <h3 className="text-base font-bold text-white">All Bookings & History</h3>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <input
                      type="text"
                      placeholder="Search customer, vehicle, phone..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full sm:w-64 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                    />

                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full sm:w-auto bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 font-semibold focus:outline-none"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Booked">Booked</option>
                      <option value="Active / On Road">Active / On Road</option>
                      <option value="Returned">Returned</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {loading ? (
                  <p className="p-6 text-slate-400 text-sm">Loading records...</p>
                ) : filteredOwnerRentals.length === 0 ? (
                  <p className="p-6 text-slate-400 text-sm">No rental records found matching filter criteria.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300">
                      <thead className="bg-slate-950 text-xs uppercase text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="px-6 py-4">Customer</th>
                          <th className="px-6 py-4">Vehicle Model</th>
                          <th className="px-6 py-4">Duration & Dates</th>
                          <th className="px-6 py-4">Total Revenue</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {filteredOwnerRentals.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-800/40 transition">
                            <td className="px-6 py-4 font-medium text-white">
                              {item.customer_name}
                              <div className="text-xs text-slate-400">{item.customer_phone}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-white">{item.car_model}</div>
                              <span className="text-xs font-mono bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                                {item.plate_number || 'N/A'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-300">
                              <div className="font-bold">{item.total_days} Days</div>
                              <span className="text-slate-500">{item.start_date} to {item.return_date}</span>
                            </td>
                            <td className="px-6 py-4 font-mono font-bold text-emerald-400">
                              Rs. {Number(item.total_revenue).toLocaleString()}
                              <div className="text-[11px] text-slate-500 font-sans">Rs. {item.daily_rate}/day</div>
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={item.status}
                                onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                className="bg-slate-950 border border-slate-700 text-xs font-semibold rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-amber-500"
                              >
                                <option value="Booked">Booked</option>
                                <option value="Active / On Road">Active / On Road</option>
                                <option value="Returned">Returned</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="text-xs text-rose-400 hover:text-rose-300 font-semibold px-2 py-1"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}