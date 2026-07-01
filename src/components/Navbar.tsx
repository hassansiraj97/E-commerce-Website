import { useState } from 'react';
import { Cpu, ShoppingCart, Database, Search, Menu, X, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  activeTab: 'storefront' | 'admin';
  setActiveTab: (tab: 'storefront' | 'admin') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  toggleCart: () => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  cartCount,
  toggleCart,
  categories,
  selectedCategory,
  setSelectedCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 text-slate-900 backdrop-blur-md border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('storefront')}>
            <div className="border border-gray-100 bg-gray-50 p-2.5 rounded-sm flex items-center justify-center">
              <Cpu className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tighter text-slate-900">
                THE RETAIL
              </span>
              <span className="font-sans text-[10px] block font-light tracking-[0.3em] text-gray-400">
                AUTOMATION
              </span>
            </div>
          </div>

          {/* Desktop Search & Filters */}
          {activeTab === 'storefront' && (
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4.5 w-4.5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search equipment, scanners, receipt printers..."
                  className="block w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-sm text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all text-xs font-sans"
                />
              </div>
            </div>
          )}

          {/* Actions Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            <nav className="flex space-x-1">
              <button
                onClick={() => setActiveTab('storefront')}
                className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === 'storefront'
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'text-gray-500 hover:text-slate-950 hover:bg-gray-50'
                }`}
              >
                Storefront
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'text-gray-500 hover:text-slate-950 hover:bg-gray-50 border border-gray-100'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>Back-Office</span>
              </button>
            </nav>

            {activeTab === 'storefront' && (
              <button
                onClick={toggleCart}
                className="relative p-2.5 rounded-sm bg-white hover:bg-gray-50 text-slate-900 transition-all cursor-pointer border border-gray-200"
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-slate-950 text-[9px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center space-x-3">
            {activeTab === 'storefront' && (
              <button
                onClick={toggleCart}
                className="relative p-2 rounded-sm bg-white text-slate-900 border border-gray-200"
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-[9px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm bg-white text-slate-900 border border-gray-200 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pt-4 pb-6 space-y-4 shadow-md">
          {activeTab === 'storefront' && (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="block w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-sm text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white text-xs"
              />
            </div>
          )}

          <div className="flex flex-col space-y-1.5">
            <button
              onClick={() => {
                setActiveTab('storefront');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider ${
                activeTab === 'storefront' ? 'bg-slate-950 text-white' : 'text-gray-500'
              }`}
            >
              Storefront View
            </button>
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 ${
                activeTab === 'admin' ? 'bg-slate-950 text-white' : 'text-gray-500'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Back-Office Hub</span>
            </button>
          </div>

          {activeTab === 'storefront' && (
            <div className="pt-3 border-t border-gray-100">
              <span className="text-[10px] text-gray-400 font-bold block mb-2 px-1 uppercase tracking-widest">
                Product Categories
              </span>
              <div className="flex flex-wrap gap-1.5 px-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      selectedCategory === cat
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-white text-gray-500 border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
