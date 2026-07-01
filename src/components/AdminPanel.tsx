import React, { useState, useRef } from 'react';
import { Product, Order } from '../types';
import {
  Plus,
  Edit3,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  DollarSign,
  Package,
  AlertTriangle,
  FileText,
  Save,
  Check,
  TrendingUp,
  X,
  PlusCircle,
  TrendingDown,
  ExternalLink,
  Search,
  Lock,
  KeyRound,
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  setProducts: (products: Product[]) => void;
  orders: Order[];
  setOrders: (orders: Order[]) => void;
  onResetCatalog: () => void;
  onLogout: () => void;
  adminPassword?: string;
  onChangePassword?: (newPass: string) => void;
}

export default function AdminPanel({
  products,
  setProducts,
  orders,
  setOrders,
  onResetCatalog,
  onLogout,
  adminPassword,
  onChangePassword,
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<'inventory' | 'orders' | 'analytics'>('inventory');
  
  // Security change password state
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [changePasswordError, setChangePasswordError] = useState('');
  const [changePasswordSuccess, setChangePasswordSuccess] = useState(false);
  
  // Search & Filters in Admin
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Product Form State (for Add/Edit)
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('');
  const [formCategory, setFormCategory] = useState('Scanners');
  const [formPrice, setFormPrice] = useState<number>(100);
  const [formStock, setFormStock] = useState<number>(10);
  const [formImage, setFormImage] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formLongDesc, setFormLongDesc] = useState('');
  const [formBadge, setFormBadge] = useState('');
  
  // Specs form array
  const [formSpecs, setFormSpecs] = useState<{ key: string; value: string }[]>([
    { key: 'Technology', value: '' },
    { key: 'Connectivity', value: '' },
  ]);

  // Import State
  const [importJson, setImportJson] = useState('');
  const [showImportArea, setShowImportArea] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Categories list
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Filtered Products for Admin List
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate stats
  const totalProductsCount = products.length;
  const totalValuation = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const averagePrice = totalProductsCount > 0 ? (products.reduce((acc, p) => acc + p.price, 0) / totalProductsCount) : 0;
  const lowStockItems = products.filter(p => p.stock <= 10);
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const totalSales = orders
    .filter(o => o.status === 'Completed' || o.status === 'Shipped')
    .reduce((acc, o) => acc + o.total, 0);

  // Handle Add Product
  const openAddForm = () => {
    setIsEditing(true);
    setEditingId(null);
    setFormName('');
    setFormBrand('');
    setFormCategory('Scanners');
    setFormPrice(100);
    setFormStock(10);
    setFormImage('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80');
    setFormDesc('');
    setFormLongDesc('');
    setFormBadge('');
    setFormSpecs([
      { key: 'Technology', value: '' },
      { key: 'Connectivity', value: '' },
    ]);
  };

  // Handle Edit Product
  const openEditForm = (product: Product) => {
    setIsEditing(true);
    setEditingId(product.id);
    setFormName(product.name);
    setFormBrand(product.brand);
    setFormCategory(product.category);
    setFormPrice(product.price);
    setFormStock(product.stock);
    setFormImage(product.image);
    setFormDesc(product.description);
    setFormLongDesc(product.longDescription);
    setFormBadge(product.badge || '');
    
    const specsArray = Object.entries(product.specs).map(([key, value]) => ({ key, value }));
    setFormSpecs(specsArray.length > 0 ? specsArray : [{ key: 'Technology', value: '' }]);
  };

  // Handle Specs manipulation
  const handleAddSpecRow = () => {
    setFormSpecs([...formSpecs, { key: '', value: '' }]);
  };

  const handleRemoveSpecRow = (index: number) => {
    setFormSpecs(formSpecs.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...formSpecs];
    updated[index][field] = val;
    setFormSpecs(updated);
  };

  // Handle Form Submit (Save / Create)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formBrand || !formImage) return;

    // Convert specs array to object
    const specsObj: Record<string, string> = {};
    formSpecs.forEach(item => {
      if (item.key.trim()) {
        specsObj[item.key.trim()] = item.value.trim();
      }
    });

    if (editingId) {
      // Edit
      const updatedProducts = products.map(p => {
        if (p.id === editingId) {
          return {
            ...p,
            name: formName,
            brand: formBrand,
            category: formCategory,
            price: formPrice,
            stock: formStock,
            image: formImage,
            description: formDesc,
            longDescription: formLongDesc,
            badge: formBadge || undefined,
            specs: specsObj,
          };
        }
        return p;
      });
      setProducts(updatedProducts);
    } else {
      // Add
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name: formName,
        brand: formBrand,
        category: formCategory,
        price: formPrice,
        stock: formStock,
        image: formImage,
        description: formDesc,
        longDescription: formLongDesc,
        badge: formBadge || undefined,
        specs: specsObj,
      };
      setProducts([newProduct, ...products]);
    }

    setIsEditing(false);
    setEditingId(null);
  };

  // Delete product
  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product from the inventory catalog?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
    }
  };

  // Export database as JSON
  const handleExportJSON = () => {
    const jsonStr = JSON.stringify(products, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `retail_automation_products_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import database from Text Box
  const handleImportJSONText = () => {
    setImportError('');
    try {
      const parsed = JSON.parse(importJson);
      if (!Array.isArray(parsed)) {
        throw new Error('Import data must be a JSON Array of products');
      }
      
      // Basic validation
      for (const item of parsed) {
        if (!item.id || !item.name || typeof item.price !== 'number' || !item.specs) {
          throw new Error(`Invalid item structure for: "${item.name || 'Unknown'}"`);
        }
      }

      setProducts(parsed);
      setImportJson('');
      setShowImportArea(false);
      alert('Catalog database successfully imported!');
    } catch (err: any) {
      setImportError(err.message || 'Malformed JSON. Check format.');
    }
  };

  // Handle raw file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          setProducts(parsed);
          alert('Catalog database successfully imported from file!');
        } else {
          alert('Error: File contents must be a JSON Array of products.');
        }
      } catch (err) {
        alert('Error parsing uploaded file. Make sure it is valid JSON.');
      }
    };
    reader.readAsText(file);
  };

  // Quick Stock refill
  const refillStock = (id: string) => {
    const updated = products.map(p => {
      if (p.id === id) {
        return { ...p, stock: p.stock + 50 };
      }
      return p;
    });
    setProducts(updated);
  };

  // Update order status
  const updateOrderStatus = (orderId: string, status: 'Pending' | 'Shipped' | 'Completed' | 'Cancelled') => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status };
      }
      return o;
    });
    setOrders(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans bg-white">
      
      {/* Backoffice Header */}
      <div className="bg-gray-50 text-slate-900 p-8 rounded-none border border-gray-200 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Administrative Dashboard</span>
          <h1 className="text-2xl font-bold mt-1 tracking-tight">Enterprise Back-Office Hub</h1>
          <p className="text-gray-500 text-xs font-light mt-1">Manage hardware inventory, upload photos, fulfill orders, and download catalog archives.</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={openAddForm}
            className="px-4 py-2.5 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 border border-slate-950 cursor-pointer shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Item</span>
          </button>
          
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 bg-white hover:bg-gray-50 text-slate-900 rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 border border-gray-200 cursor-pointer shadow-xs transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Catalog</span>
          </button>

          <button
            onClick={() => setShowImportArea(!showImportArea)}
            className="px-4 py-2.5 bg-white hover:bg-gray-50 text-slate-900 rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 border border-gray-200 cursor-pointer shadow-xs transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset catalog back to the default Zebra and Epson equipment? All manual edits will be lost.')) {
                onResetCatalog();
              }
            }}
            className="p-2.5 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-600 rounded-none border border-gray-200 transition-all cursor-pointer shadow-xs"
            title="Reset Catalog to Defaults"
          >
            <RotateCcw className="w-4.5 h-4.5" />
          </button>

          <button
            onClick={() => {
              setNewPasswordInput('');
              setConfirmPasswordInput('');
              setChangePasswordError('');
              setChangePasswordSuccess(false);
              setShowChangePasswordModal(true);
            }}
            className="px-4 py-2.5 bg-white hover:bg-gray-50 text-slate-900 rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 border border-gray-200 cursor-pointer shadow-xs transition-all"
            title="Change Administrative Passkey"
          >
            <KeyRound className="w-4 h-4" />
            <span>Passkey</span>
          </button>

          <button
            onClick={onLogout}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-none text-xs font-bold uppercase tracking-widest flex items-center space-x-2 border border-rose-600 cursor-pointer shadow-xs transition-all"
            title="Securely Lock Back-Office Portal"
          >
            <Lock className="w-4 h-4" />
            <span>Lock Hub</span>
          </button>
        </div>
      </div>

      {/* JSON Import Overlay Drawer */}
      {showImportArea && (
        <div className="bg-white border border-gray-200 shadow-xs rounded-none p-6 mb-8 relative animate-fadeIn">
          <button
            onClick={() => setShowImportArea(false)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-sm font-bold text-slate-950 mb-2">Import Catalog Database</h3>
          <p className="text-xs text-slate-500 mb-4 leading-relaxed font-light">
            Upload your `products.json` file directly or paste the JSON array string below to sync your customized business catalog.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 border border-dashed border-gray-200 rounded-none hover:border-slate-950 transition-all flex flex-col items-center justify-center text-center bg-gray-50">
              <Upload className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Upload JSON Database File</span>
              <input
                type="file"
                accept=".json"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 px-4 py-1.5 bg-white border border-gray-200 rounded-none text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-gray-50 cursor-pointer shadow-xs"
              >
                Browse File
              </button>
            </div>

            <div>
              <textarea
                rows={5}
                value={importJson}
                onChange={(e) => setImportJson(e.target.value)}
                placeholder='Paste raw database JSON array here: [{"id":"prod-1", "name":"Custom Product" ... }]'
                className="w-full p-3 border border-gray-200 rounded-none text-xs font-mono focus:outline-none focus:border-slate-950 text-slate-900 bg-white"
              />
              {importError && (
                <span className="text-xs font-semibold text-rose-500 block mt-1">{importError}</span>
              )}
              <button
                onClick={handleImportJSONText}
                className="mt-3 w-full py-2 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer border border-slate-950"
              >
                Sync Paste Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Backoffice Tabs */}
      <div className="flex border-b border-gray-200 mb-8">
        <button
          onClick={() => setActiveSubTab('inventory')}
          className={`pb-4 px-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${
            activeSubTab === 'inventory'
              ? 'border-slate-950 text-slate-950 font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-800'
          }`}
        >
          Inventory Catalog ({totalProductsCount})
        </button>
        <button
          onClick={() => setActiveSubTab('orders')}
          className={`pb-4 px-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${
            activeSubTab === 'orders'
              ? 'border-slate-950 text-slate-950 font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-800'
          }`}
        >
          Real-time Customer Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveSubTab('analytics')}
          className={`pb-4 px-6 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${
            activeSubTab === 'analytics'
              ? 'border-slate-950 text-slate-950 font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-800'
          }`}
        >
          Valuation & Analytics
        </button>
      </div>

      {/* Active Tab View */}
      {activeSubTab === 'inventory' && (
        <div>
          {/* List Search & Filter Controls */}
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center space-y-3 md:space-y-0 md:space-x-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-slate-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID, name, brand, or model..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-700 placeholder-slate-400 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex space-x-2.5">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-700 focus:outline-none"
              >
                <option value="All">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Product edit/add form modal */}
          {isEditing && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <div onClick={() => setIsEditing(false)} className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" />
              
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full z-10 overflow-hidden relative border border-slate-100 max-h-[90vh] flex flex-col">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <h3 className="text-base font-black text-slate-800">
                    {editingId ? 'Edit Catalog Product details' : 'Deploy New Hardware Product'}
                  </h3>
                  <button onClick={() => setIsEditing(false)} className="p-1 rounded-full hover:bg-slate-200">
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto flex-1 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Product Name</label>
                      <input
                        required
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Zebra LS2208 Scanner"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Brand Name</label>
                      <input
                        required
                        type="text"
                        value={formBrand}
                        onChange={(e) => setFormBrand(e.target.value)}
                        placeholder="Zebra"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="Scanners">Scanners</option>
                        <option value="Printers">Printers</option>
                        <option value="POS Systems">POS Systems</option>
                        <option value="Cash Drawers">Cash Drawers</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Price ($ USD)</label>
                      <input
                        required
                        type="number"
                        min="0"
                        step="0.01"
                        value={formPrice}
                        onChange={(e) => setFormPrice(parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Stock Level</label>
                      <input
                        required
                        type="number"
                        min="0"
                        value={formStock}
                        onChange={(e) => setFormStock(parseInt(e.target.value, 10) || 0)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Product Image Link</label>
                    <input
                      required
                      type="text"
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Short Preview Description</label>
                    <input
                      required
                      type="text"
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      placeholder="Compact and powerful barcode reader..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Long-form Detail Description</label>
                    <textarea
                      required
                      rows={3}
                      value={formLongDesc}
                      onChange={(e) => setFormLongDesc(e.target.value)}
                      placeholder="The Zebra LS2208 is designed for robust commercial operations..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Product Badge (Optional)</label>
                      <input
                        type="text"
                        value={formBadge}
                        onChange={(e) => setFormBadge(e.target.value)}
                        placeholder="Best Seller / New / 20% Off"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  {/* Specifications list (interactive key/value pairs) */}
                  <div className="border-t border-slate-100 pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Technical Specs Sheet
                      </label>
                      <button
                        type="button"
                        onClick={handleAddSpecRow}
                        className="text-xs font-semibold text-cyan-600 hover:text-cyan-500 flex items-center"
                      >
                        <PlusCircle className="w-3.5 h-3.5 mr-1" /> Add Spec Row
                      </button>
                    </div>

                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {formSpecs.map((spec, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <input
                            required
                            type="text"
                            value={spec.key}
                            onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                            placeholder="Specification (e.g. Speed)"
                            className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none"
                          />
                          <input
                            required
                            type="text"
                            value={spec.value}
                            onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                            placeholder="Value (e.g. 350 mm/s)"
                            className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveSpecRow(idx)}
                            disabled={formSpecs.length <= 1}
                            className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-slate-50 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-4 border-t border-slate-100 flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="flex-1 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-slate-900 hover:bg-cyan-600 text-white rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingId ? 'Update Item' : 'Publish Product'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Product Grid Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Product</th>
                    <th className="py-4 px-4">Brand</th>
                    <th className="py-4 px-4">Category</th>
                    <th className="py-4 px-4">Price</th>
                    <th className="py-4 px-4">Stock</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-slate-400">
                        No products found matching your active backoffice search parameters.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-slate-50/50 transition-all">
                        <td className="py-4 px-6 flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-50 border border-slate-100 p-1.5 rounded-lg flex items-center justify-center flex-shrink-0">
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-slate-800 block truncate max-w-[240px]">{product.name}</span>
                            <span className="text-[10px] font-mono text-slate-400 block">ID: {product.id}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-semibold text-slate-600">{product.brand}</td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center rounded-full bg-cyan-50/50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-700 border border-cyan-100/30">
                            {product.category}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-bold text-slate-800">${product.price.toFixed(2)}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            {product.stock === 0 ? (
                              <span className="font-bold text-rose-600">OUT OF STOCK</span>
                            ) : product.stock <= 10 ? (
                              <span className="font-bold text-amber-600">{product.stock} Left</span>
                            ) : (
                              <span className="font-semibold text-slate-700">{product.stock} units</span>
                            )}
                            {product.stock <= 10 && (
                              <button
                                onClick={() => refillStock(product.id)}
                                className="px-2 py-0.5 bg-slate-100 hover:bg-cyan-500 hover:text-white rounded text-[9px] font-bold text-slate-600 transition-colors cursor-pointer"
                                title="Refill stock by +50"
                              >
                                +50 Stock
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => openEditForm(product)}
                              className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-cyan-600 rounded-lg transition-colors border border-slate-200/50 cursor-pointer"
                              title="Edit item information"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-1.5 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors border border-slate-200/50 cursor-pointer"
                              title="Delete from database"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'orders' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center">
              <FileText className="w-4 h-4 mr-1.5 text-cyan-600" /> Current Customer Active Orders
            </h3>

            {orders.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p>No orders logged in this browser session.</p>
                <p className="text-xs mt-1 text-slate-400">Go to the **Storefront**, add items to your cart, and place a simulated checkout order to populate this feed!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map(order => (
                  <div key={order.id} className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/30">
                    {/* Order Metadata bar */}
                    <div className="bg-slate-50 p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0 text-xs">
                      <div>
                        <span className="font-bold text-slate-800 block">Order ID: {order.id}</span>
                        <span className="text-slate-400 text-[10px]">Placed Date: {order.date}</span>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-500 font-medium">Status:</span>
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          className={`px-3 py-1 rounded-lg font-bold uppercase tracking-wider text-[10px] focus:outline-none border cursor-pointer ${
                            order.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            order.status === 'Shipped' ? 'bg-cyan-50 text-cyan-700 border-cyan-200' :
                            order.status === 'Cancelled' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                            'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    {/* Order content detail */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Customer / Shipping Info</span>
                        <span className="font-bold text-slate-800 block">{order.customerDetails.name}</span>
                        <span className="text-slate-500 block">{order.customerDetails.email}</span>
                        <p className="text-slate-500 mt-1.5 leading-relaxed bg-white border border-slate-200/50 p-2.5 rounded-xl">{order.customerDetails.address}</p>
                      </div>

                      <div className="md:col-span-2 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Purchased Equipment</span>
                          <div className="space-y-2 max-h-36 overflow-y-auto">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between items-center bg-white p-2 border border-slate-100 rounded-xl">
                                <div className="min-w-0 pr-4">
                                  <span className="font-bold text-slate-700 block truncate">{item.name}</span>
                                  <span className="text-[10px] text-slate-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</span>
                                </div>
                                <span className="font-bold text-slate-800 flex-shrink-0">${(item.quantity * item.price).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex justify-between items-end mt-4">
                          <div className="text-[10px] text-slate-400 font-semibold leading-none">
                            * Includes automated express shipping tracking logs
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 block text-[10px]">Grand Order Total</span>
                            <span className="text-lg font-black text-slate-900">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeSubTab === 'analytics' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Key Metric Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Catalog Valuation</span>
                <div className="p-2 bg-cyan-50 text-cyan-600 rounded-xl border border-cyan-100">
                  <DollarSign className="w-5 h-5" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 block">${totalValuation.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="text-[10px] text-slate-400 font-medium block mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 text-emerald-500 mr-1" /> Based on price * stock formula
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Catalog Product Count</span>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
                  <Package className="w-5 h-5" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 block">{totalProductsCount} Items</span>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">Spread across 5 categories</span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Price Point</span>
                <div className="p-2 bg-violet-50 text-violet-600 rounded-xl border border-violet-100">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 block">${averagePrice.toFixed(2)}</span>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">Mid-to-high ticket commercial range</span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Stock Alarms</span>
                <div className="p-2 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              </div>
              <span className="text-2xl font-black text-slate-900 block">{lowStockItems.length} Warnings</span>
              <span className="text-[10px] text-slate-400 font-medium block mt-1">Includes {outOfStockCount} Out-of-Stock</span>
            </div>
          </div>

          {/* Low Stock Warning Panel */}
          {lowStockItems.length > 0 && (
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6 bg-gradient-to-r from-white to-amber-50/20">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-4 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1.5 text-amber-600" /> Low Stock Restock Panel (Recommended Reorders)
              </h4>
              <div className="space-y-3">
                {lowStockItems.map(p => (
                  <div key={p.id} className="flex justify-between items-center text-xs p-3 bg-white border border-slate-100 rounded-xl shadow-xs">
                    <div>
                      <span className="font-bold text-slate-800">{p.name}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Category: {p.category} | Current Stock: {p.stock}</span>
                    </div>

                    <button
                      onClick={() => refillStock(p.id)}
                      className="px-3.5 py-1.5 bg-amber-50 hover:bg-amber-600 text-amber-700 hover:text-white border border-amber-200 hover:border-amber-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      Restock +50 Units
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Simulated Telemetry Log */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Enterprise System Telemetry</h4>
            <div className="bg-slate-950 text-slate-400 p-4 rounded-xl font-mono text-[10px] space-y-1.5 border border-slate-900 leading-relaxed shadow-inner max-h-56 overflow-y-auto">
              <div>[2026-07-01 09:40:12] <span className="text-emerald-500">[INFO]</span> Database connection established successfully. Client pool configured.</div>
              <div>[2026-07-01 09:41:03] <span className="text-emerald-500">[INFO]</span> Initialized products catalog state. {products.length} active models parsed.</div>
              {orders.length > 0 && (
                <div>[2026-07-01 09:41:45] <span className="text-cyan-400">[ORDER]</span> Received webhook callback. Processed order total: ${totalSales.toFixed(2)}</div>
              )}
              {lowStockItems.length > 0 && (
                <div>[2026-07-01 09:42:01] <span className="text-amber-500">[WARN]</span> Inventory stock check triggered. {lowStockItems.length} products below standard threshold (10 units).</div>
              )}
              <div>[2026-07-01 09:42:30] <span className="text-cyan-500">[SYSTEM]</span> SSL Certificate verified. All checkout routes fully encrypted. Ready.</div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 shadow-2xl rounded-none w-full max-w-md overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className="bg-slate-950 text-white p-6 relative">
              <button
                onClick={() => setShowChangePasswordModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-slate-300" />
                <span>Change Administrative Passkey</span>
              </h3>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest mt-1 font-bold">
                Security Settings
              </p>
            </div>

            {/* Form Content */}
            <div className="p-6">
              {changePasswordSuccess ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-none flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Passkey Changed Successfully</h4>
                  <p className="text-xs text-gray-500 font-light mt-1.5 leading-relaxed">
                    The administrative gate is now secured with your new passkey. Please memorize it to avoid being locked out.
                  </p>
                  <button
                    onClick={() => setShowChangePasswordModal(false)}
                    className="mt-6 px-6 py-2.5 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest cursor-pointer transition-all"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setChangePasswordError('');

                    if (!newPasswordInput.trim()) {
                      setChangePasswordError('Password cannot be empty.');
                      return;
                    }

                    if (newPasswordInput !== confirmPasswordInput) {
                      setChangePasswordError('Passwords do not match.');
                      return;
                    }

                    if (onChangePassword) {
                      onChangePassword(newPasswordInput.trim());
                      setChangePasswordSuccess(true);
                    } else {
                      setChangePasswordError('An unexpected authentication system error occurred.');
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                      New Passkey
                    </label>
                    <input
                      type="password"
                      value={newPasswordInput}
                      onChange={(e) => {
                        setNewPasswordInput(e.target.value);
                        if (changePasswordError) setChangePasswordError('');
                      }}
                      placeholder="Enter new passkey"
                      className="block w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-none text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white text-xs font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Confirm New Passkey
                    </label>
                    <input
                      type="password"
                      value={confirmPasswordInput}
                      onChange={(e) => {
                        setConfirmPasswordInput(e.target.value);
                        if (changePasswordError) setChangePasswordError('');
                      }}
                      placeholder="Confirm new passkey"
                      className="block w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-none text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white text-xs font-mono"
                      required
                    />
                  </div>

                  {changePasswordError && (
                    <div className="text-rose-600 text-xs font-medium flex items-center gap-1.5 mt-2">
                      <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse" />
                      <span>{changePasswordError}</span>
                    </div>
                  )}

                  <div className="pt-4 flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowChangePasswordModal(false)}
                      className="px-4 py-2 text-gray-500 hover:text-slate-900 text-xs font-bold uppercase tracking-widest border border-transparent rounded-none cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest rounded-none border border-slate-950 cursor-pointer shadow-xs transition-all"
                    >
                      Save Passkey
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
