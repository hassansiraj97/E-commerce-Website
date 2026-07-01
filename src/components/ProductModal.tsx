import { useState } from 'react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingCart, ShieldCheck, Truck, ArrowRight, Settings } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setQuantity(1); // Reset
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-white rounded-none shadow-xl border border-gray-200 overflow-hidden max-w-4xl w-full z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-none bg-white hover:bg-gray-100 text-slate-900 border border-gray-200 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Panel: Image & Hero styling */}
          <div className="relative p-8 bg-gray-50 flex flex-col justify-center items-center border-r border-gray-100 font-sans">
            {product.badge && (
              <span className="absolute top-4 left-4 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white bg-slate-950 rounded-none">
                {product.badge}
              </span>
            )}
            
            <div className="w-full max-w-[320px] aspect-square rounded-none overflow-hidden bg-white p-4 border border-gray-100 flex items-center justify-center shadow-xs">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="mt-6 flex flex-col space-y-2 w-full text-center">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{product.brand} Hardware</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{product.category} Solutions</span>
            </div>
          </div>

          {/* Right Panel: Descriptions, Specs, Actions */}
          <div className="p-8 flex flex-col justify-between h-full max-h-[85vh] overflow-y-auto font-sans">
            <div>
              {/* Product Info */}
              <div className="mb-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.brand}</span>
                <h2 className="text-xl font-bold text-slate-900 mt-1 tracking-tight">{product.name}</h2>
              </div>

              {/* Price & Stock */}
              <div className="flex items-center justify-between py-4 border-b border-gray-100 mb-6">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Retail Price</span>
                  <span className="text-2xl font-bold text-slate-900 block">${product.price.toFixed(2)}</span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Availability</span>
                  {isOutOfStock ? (
                    <span className="inline-flex items-center rounded-none bg-rose-50 border border-rose-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-800">
                      Out of Stock
                    </span>
                  ) : isLowStock ? (
                    <span className="inline-flex items-center rounded-none bg-amber-50 border border-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 animate-pulse">
                      Low Stock ({product.stock} units)
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-none bg-emerald-50 border border-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 font-sans">
                      In Stock ({product.stock} units)
                    </span>
                  )}
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 font-sans">Overview</h4>
                  <p className="text-slate-600 text-xs leading-relaxed font-light">{product.longDescription}</p>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="mb-8 font-sans">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center">
                  <Settings className="w-4 h-4 mr-1.5 text-slate-500" />
                  Technical Specifications
                </h4>
                <div className="bg-gray-50/50 border border-gray-100 rounded-none p-4 space-y-2.5">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center text-xs pb-2 border-b border-gray-200/50 last:border-0 last:pb-0 font-light">
                      <span className="font-semibold text-gray-500">{key}</span>
                      <span className="font-semibold text-slate-800 text-right max-w-[200px] truncate">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions (Quantity and Cart Add) */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-widest">Select Quantity</span>
                
                {/* Quantity adjust buttons */}
                <div className="flex items-center space-x-1 border border-gray-200 rounded-none p-1 bg-gray-50">
                  <button
                    disabled={quantity <= 1 || isOutOfStock}
                    onClick={handleDecrease}
                    className="p-2 rounded-none bg-white border border-gray-200 text-slate-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-sans font-bold text-slate-800">{quantity}</span>
                  <button
                    disabled={quantity >= product.stock || isOutOfStock}
                    onClick={handleIncrease}
                    className="p-2 rounded-none bg-white border border-gray-200 text-slate-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Shipping/Warranty fast info */}
              <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-4 bg-gray-50/50 rounded-none p-3 border border-dashed border-gray-200">
                <span className="flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1 text-slate-500" /> Full Manufacturer Warranty
                </span>
                <span className="flex items-center">
                  <Truck className="w-4 h-4 mr-1 text-slate-500" /> Free Express Shipping
                </span>
              </div>

              {/* CTA add button */}
              <button
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center space-x-2 py-4 rounded-none text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  isOutOfStock
                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-slate-950 hover:bg-slate-800 text-white cursor-pointer shadow-xs'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add {quantity} {quantity === 1 ? 'Item' : 'Items'} to Cart • ${(product.price * quantity).toFixed(2)}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
