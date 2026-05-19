import React, { useState } from 'react';

export default function App() {
  // State Utama untuk Alur Halaman (Pilihan awal di-set ke 'login')
  const [currentPage, setCurrentPage] = useState('login'); // 'login', 'catalog', 'checkout', 'success'
  
  // State Input Form & Filter
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedCupcake, setSelectedCupcake] = useState(null);
  
  // State Data Pengiriman & Pembayaran
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'E-Wallet (Dana/Ovo/Gopay)'
  });

  // Data Mockup Kategori & Produk sesuai referensi
  const categories = [
    { id: 'All', label: 'ALL', icon: '🧁' },
    { id: 'Chocolate', label: 'CHOCOLATE', icon: '🍫' },
    { id: 'Fruits', label: 'FRUITS', icon: '🍓' },
    { id: 'Butter', label: 'BUTTER', icon: '🧈' },
  ];

  const cupcakes = [
    { id: 1, name: 'Sugar Crush', category: 'Fruits', price: '$8.30', pcs: '6 PCS', tag: 'Best Seller', bg: 'bg-pink-100' },
    { id: 2, name: 'Choco Delight', category: 'Chocolate', price: '$6.30', pcs: '6 PCS', tag: 'New', bg: 'bg-orange-100' },
    { id: 3, name: 'Butter Creamy', category: 'Butter', price: '$5.50', pcs: '6 PCS', tag: 'Classic', bg: 'bg-yellow-100' },
  ];

  // Handler: Proses Masuk / Log In
  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setCurrentPage('catalog');
    }
  };

  // Handler: Klik Tombol Beli (+) langsung arahkan ke Form Order
  const handleBuyNow = (product) => {
    setSelectedCupcake(product);
    setCurrentPage('checkout');
  };

  // Handler: Submit Form Pemesanan Akhir
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setCurrentPage('success');
  };

  return (
    <div className="min-h-screen bg-[#f8c8dc] font-sans text-gray-800 antialiased selection:bg-pink-200 pb-12">
      
      {/* Top Controller Bar - Memudahkan navigasi uji coba alur */}
      <div className="bg-white/80 backdrop-blur-md p-3 flex justify-center gap-4 border-b border-pink-200 sticky top-0 z-50 shadow-sm text-xs font-bold">
        <span className="self-center text-gray-500 tracking-wider">FLOW CONTROL:</span>
        <button 
          onClick={() => setCurrentPage('login')} 
          className={`px-3 py-1 rounded-full transition-all ${currentPage === 'login' ? 'bg-[#b63b65] text-white shadow' : 'bg-pink-50 text-[#b63b65]'}`}
        >
          🔑 1. Login
        </button>
        <button 
          onClick={() => setCurrentPage('catalog')} 
          className={`px-3 py-1 rounded-full transition-all ${currentPage === 'catalog' ? 'bg-[#b63b65] text-white shadow' : 'bg-pink-50 text-[#b63b65]'}`}
        >
          🛍️ 2. Catalog
        </button>
        <button 
          onClick={() => setCurrentPage('checkout')} 
          className={`px-3 py-1 rounded-full transition-all ${currentPage === 'checkout' ? 'bg-[#b63b65] text-white shadow' : 'bg-pink-50 text-[#b63b65]'}`}
        >
          📝 3. Checkout
        </button>
        <button 
          onClick={() => setCurrentPage('success')} 
          className={`px-3 py-1 rounded-full transition-all ${currentPage === 'success' ? 'bg-[#b63b65] text-white shadow' : 'bg-pink-50 text-[#b63b65]'}`}
        >
          🎉 4. Success
        </button>
      </div>

      {/* ========================================================= */}
      {/* 1. TAMPILAN: HALAMAN LOGIN                                */}
      {/* ========================================================= */}
      {currentPage === 'login' && (
        <div className="flex justify-center items-center py-16 px-4 animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 border-4 border-white relative overflow-hidden">
            <div className="text-center mb-8">
              <span className="text-4xl">🧁</span>
              <h2 className="text-4xl font-serif italic font-bold text-gray-900 mt-2">Log In</h2>
              <p className="text-gray-400 text-sm font-medium mt-1">Welcome back to Cupcake App</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">E-mail Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="salwa@example.com" 
                  className="w-full px-5 py-3.5 rounded-full bg-pink-50/50 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-medium transition-all text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full px-5 py-3.5 rounded-full bg-pink-50/50 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-medium transition-all text-sm"
                  required
                />
              </div>

              <div className="text-right pr-2">
                <a href="#forgot" className="text-xs font-bold text-[#b63b65] hover:underline">Forgot Password?</a>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#b63b65] text-white py-4 rounded-full font-bold shadow-lg shadow-pink-200 hover:bg-[#993054] transition-all text-base mt-2 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Log In & Explore Menu
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Or Log In With</p>
              <div className="flex justify-center gap-4">
                <button className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center font-bold text-sm shadow-sm hover:scale-105 transition-transform">🍏</button>
                <button className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center font-bold text-sm shadow-sm hover:scale-105 transition-transform text-blue-600">🔵</button>
                <button className="w-10 h-10 rounded-full bg-red-50 border border-red-100 flex items-center justify-center font-bold text-sm shadow-sm hover:scale-105 transition-transform">🔴</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. TAMPILAN: KATALOG PRODUK                               */}
      {/* ========================================================= */}
      {currentPage === 'catalog' && (
        <div className="max-w-6xl mx-auto px-4 mt-6 animate-fadeIn">
          {/* User Welcome Greeting */}
          <div className="flex justify-between items-center bg-white/40 p-4 rounded-full backdrop-blur-sm border border-white/50 mb-8">
            <div className="pl-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Welcome back,</p>
              <h3 className="text-lg font-bold text-gray-900">{email || 'rara@example.com'}</h3>
            </div>
            <button 
              onClick={() => { setEmail(''); setPassword(''); setCurrentPage('login'); }} 
              className="bg-white/80 text-xs font-bold px-4 py-2 rounded-full text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>

          {/* Hero Banner */}
          <header className="px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-8">
            <div className="md:w-1/2 space-y-4">
              <span className="bg-white/80 text-[#b63b65] text-xs font-black tracking-widest px-4 py-1.5 rounded-full border border-pink-200 shadow-sm uppercase">🧁 Cake your day</span>
              <h2 className="text-5xl md:text-6xl font-serif italic font-bold text-gray-950 leading-tight">
                Sweetness in <br />every single <span className="text-[#b63b65]">bite.</span>
              </h2>
              <p className="text-gray-700 font-medium text-base max-w-md">
                Indulge in our exquisite cupcake collection craftfully made with only the finest premium ingredients.
              </p>
            </div>
            
            {/* Visual Cardout */}
            <div className="md:w-1/2 flex justify-center">
              <div className="bg-white/40 p-4 rounded-[3rem] backdrop-blur-sm border border-white/60 shadow-xl max-w-xs text-center relative group">
                <div className="bg-white rounded-[2.5rem] p-6 border-2 border-dashed border-pink-300">
                  <span className="text-6xl block mb-2 animate-bounce">🧁</span>
                  <h3 className="font-serif italic font-bold text-2xl text-gray-900">Sugar Crush</h3>
                  <p className="text-xs text-gray-400 font-bold tracking-widest uppercase my-1">Ingredients</p>
                  <p className="text-xs text-gray-500 font-medium">Butter, cocoa, organic eggs, baking powder, and fresh cherry topping.</p>
                  <div className="mt-4 bg-pink-50 text-[#b63b65] font-black py-2 rounded-full border border-pink-100">$8.30</div>
                </div>
              </div>
            </div>
          </header>

          {/* Catalog & Filter Section */}
          <main className="bg-white/60 backdrop-blur-md rounded-t-[3.5rem] pt-12 pb-24 border-t-4 border-white shadow-xl max-w-6xl mx-auto px-6 md:px-12">
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-serif italic font-bold text-gray-950">My Cupcakes</h3>
              <p className="text-gray-500 font-semibold text-sm mt-1">Here you can see different categories of our cupcakes</p>
            </div>

            {/* Categories Navigation (Flexbox) */}
            <div className="flex justify-center gap-3 md:gap-6 overflow-x-auto pb-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs tracking-wider border transition-all shadow-sm cursor-pointer ${category === cat.id ? 'bg-[#b63b65] text-white border-[#b63b65] scale-105 shadow-pink-300' : 'bg-white text-gray-500 border-pink-100 hover:bg-pink-50'}`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Products Grid (CSS Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
              {cupcakes
                .filter(item => category === 'All' || item.category === category)
                .map((item) => (
                  <div key={item.id} className="bg-white rounded-[2.5rem] p-5 shadow-lg shadow-pink-100/40 border border-pink-50 flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300">
                    <div>
                      {/* Badge & Image area */}
                      <div className={`w-full h-44 rounded-[2rem] ${item.bg} relative flex items-center justify-center border border-white/50 shadow-inner`}>
                        <span className="absolute top-3 left-3 bg-white/90 text-[#b63b65] text-[10px] font-black px-2.5 py-1 rounded-full uppercase border border-pink-100">{item.tag}</span>
                        <span className="text-6xl">🧁</span>
                      </div>
                      
                      {/* Detail */}
                      <div className="mt-4 px-1">
                        <h4 className="text-2xl font-serif italic font-bold text-gray-900">{item.name}</h4>
                        <p className="text-xs font-bold text-gray-400 mt-0.5">{item.pcs}</p>
                      </div>
                    </div>

                    {/* Price & Action Button */}
                    <div className="flex justify-between items-center mt-6 pt-3 border-t border-pink-50/50">
                      <span className="text-xl font-black text-gray-900">{item.price}</span>
                      <button 
                        onClick={() => handleBuyNow(item)}
                        className="w-10 h-10 bg-[#b63b65] text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md shadow-pink-200 hover:bg-[#993054] active:scale-95 transition-all cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </main>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. TAMPILAN: FORM PEMESANAN & ALAMAT                      */}
      {/* ========================================================= */}
      {currentPage === 'checkout' && (
        <div className="max-w-2xl mx-auto px-4 mt-8 animate-fadeIn">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-6 md:p-8 border-4 border-white">
            
            {/* Header Form */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-pink-100">
              <button 
                onClick={() => setCurrentPage('catalog')} 
                className="w-8 h-8 rounded-full bg-pink-50 text-[#b63b65] font-bold flex items-center justify-center hover:bg-pink-100 transition-colors cursor-pointer"
              >
                ←
              </button>
              <div>
                <h3 className="text-2xl font-serif italic font-bold text-gray-950">Form Pemesanan & Alamat</h3>
                <p className="text-xs text-gray-400 font-semibold">Lengkapi data pengiriman rumah dan metode transaksi</p>
              </div>
            </div>

            {/* Detail Kue yang dipilih */}
            {selectedCupcake && (
              <div className="bg-pink-50/50 rounded-2xl p-4 mb-6 border border-pink-100 flex justify-between items-center font-medium text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🧁</span>
                  <div>
                    <p className="text-gray-900 font-black text-base">{selectedCupcake.name}</p>
                    <p className="text-xs text-gray-400">Paket Isi: {selectedCupcake.pcs} ({selectedCupcake.category})</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-bold">Total Pembayaran:</p>
                  <p className="font-black text-xl text-[#b63b65]">{selectedCupcake.price}</p>
                </div>
              </div>
            )}

            {/* Form Input Transaksi */}
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">Nama Lengkap Penerima</label>
                <input 
                  type="text" 
                  value={orderForm.name}
                  onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                  placeholder="Masukkan nama penerima paket kue" 
                  className="w-full px-5 py-3 rounded-full bg-pink-50/30 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-medium text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">Nomor Telepon / WhatsApp</label>
                <input 
                  type="tel" 
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                  placeholder="Contoh: 081234567890" 
                  className="w-full px-5 py-3 rounded-full bg-pink-50/30 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-medium text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">Alamat Pengiriman Rumah</label>
                <textarea 
                  rows="3"
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                  placeholder="Tulis nama jalan, blok, nomor rumah, RT/RW, dan kecamatan tujuan" 
                  className="w-full px-5 py-3 rounded-2xl bg-pink-50/30 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-medium text-sm resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-2">Pilih Opsi Metode Bayar</label>
                <select 
                  value={orderForm.paymentMethod}
                  onChange={(e) => setOrderForm({...orderForm, paymentMethod: e.target.value})}
                  className="w-full px-5 py-3.5 rounded-full bg-pink-50/30 border border-pink-100 focus:outline-none focus:ring-2 focus:ring-[#b63b65] font-bold text-sm text-gray-700"
                >
                  <option value="E-Wallet (Dana/Ovo/Gopay)">📱 E-Wallet (Dana / Ovo / Gopay / ShopeePay)</option>
                  <option value="Virtual Account Bank">🏦 Virtual Account Bank (BCA / Mandiri / BNI)</option>
                  <option value="COD (Bayar di Tempat)">💵 COD (Bayar Langsung di Tempat)</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#b63b65] text-white py-4 rounded-full font-bold shadow-lg shadow-pink-200 hover:bg-[#993054] active:scale-95 transition-all text-base mt-4 cursor-pointer"
              >
                Konfirmasi Pembayaran & Selesaikan Order ✨
              </button>
            </form>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. TAMPILAN: TRANSAKSI SUKSES / NOTA                      */}
      {/* ========================================================= */}
      {currentPage === 'success' && (
        <div className="max-w-md mx-auto px-4 mt-16 animate-fadeIn text-center">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 border-4 border-white">
            <span className="text-6xl block mb-4 animate-bounce">🎉</span>
            <h3 className="text-3xl font-serif italic font-bold text-gray-950 mb-2">Pembayaran Sukses!</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">
              Terima kasih <span className="font-bold text-gray-800">{orderForm.name || 'Penerima'}</span>, pembayaran berhasil divalidasi. Kue pesananmu akan dikirim menggunakan opsi pengiriman terpilih.
            </p>
            
            {/* Nota Bukti Transaksi */}
            <div className="bg-pink-50/50 rounded-2xl p-4 text-left border border-pink-100 text-xs space-y-1.5 font-medium mb-6">
              <p className="font-bold border-b border-dashed border-pink-200 pb-1.5 mb-1.5 text-[#b63b65]">🧾 NOTA BUKTI PENGIRIMAN</p>
              {selectedCupcake && <p><span className="text-gray-400">Produk:</span> {selectedCupcake.name} ({selectedCupcake.price})</p>}
              <p><span className="text-gray-400">Nama Penerima:</span> {orderForm.name}</p>
              <p><span className="text-gray-400">No. HP / WA:</span> {orderForm.phone}</p>
              <p><span className="text-gray-400">Alamat Rumah:</span> {orderForm.address}</p>
              <p><span className="text-gray-400">Metode Bayar:</span> {orderForm.paymentMethod}</p>
              <p className="pt-2 border-t border-dashed border-pink-200 font-bold"><span className="text-gray-400 font-normal">Status Paket:</span> 🚚 Kurir sedang menyiapkan pesanan</p>
            </div>

            <button 
              onClick={() => {
                setSelectedCupcake(null);
                setOrderForm({ name: '', phone: '', address: '', paymentMethod: 'E-Wallet (Dana/Ovo/Gopay)' });
                setCurrentPage('catalog');
              }}
              className="w-full bg-[#b63b65] text-white py-3.5 rounded-full font-bold hover:bg-[#993054] transition-colors cursor-pointer"
            >
              Kembali Belanja Menu Lain
            </button>
          </div>
        </div>
      )}

    </div>
  );
}