import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { Eye, ShoppingCart, ShieldCheck, Truck } from 'lucide-react';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-none overflow-hidden border border-gray-100 hover:border-slate-400 transition-all duration-300 flex flex-col h-full"
    >
      {/* Product Image & Badge container */}
      <div className="relative pt-[75%] bg-gray-50 overflow-hidden">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white bg-slate-950 rounded-none">
            {product.badge}
          </span>
        )}
        
        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
          <button
            onClick={() => onQuickView(product)}
            className="px-4 py-2 bg-slate-950 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all rounded-none cursor-pointer flex items-center space-x-1.5 shadow-xs"
          >
            <Eye className="w-4 h-4" />
            <span>Quick View</span>
          </button>
        </div>

        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
        />
      </div>

      {/* Info Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 mb-1.5 uppercase tracking-widest">
          <span>{product.brand}</span>
          <span className="text-gray-500 font-light">{product.category}</span>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="text-sm font-semibold text-slate-900 hover:text-gray-500 cursor-pointer line-clamp-1 transition-colors font-sans mb-2"
        >
          {product.name}
        </h3>

        <p className="text-gray-500 text-xs line-clamp-2 mb-4 flex-1 leading-relaxed font-light">
          {product.description}
        </p>

        {/* Specifications Preview (first 2) */}
        <div className="bg-gray-50/50 rounded-none p-3 mb-4 space-y-1.5 border border-gray-100">
          {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
            <div key={key} className="flex justify-between items-center text-[10px] text-gray-500">
              <span className="font-medium text-gray-400">{key}:</span>
              <span className="font-semibold text-gray-700 truncate max-w-[130px]">{val}</span>
            </div>
          ))}
        </div>

        {/* Quick Badges */}
        <div className="flex items-center space-x-3 mb-4 text-[9px] text-gray-400 font-bold uppercase tracking-wider">
          <span className="flex items-center text-slate-700">
            <ShieldCheck className="w-3.5 h-3.5 mr-1 text-slate-500" />
            Warranty Included
          </span>
          <span className="flex items-center text-slate-700">
            <Truck className="w-3.5 h-3.5 mr-1 text-slate-500" />
            Express Ship
          </span>
        </div>

        {/* Pricing & Cart Action */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          <div>
            <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Price</span>
            <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
          </div>

          <div className="flex flex-col items-end">
            {/* Stock indicator */}
            <div className="mb-2">
              {isOutOfStock ? (
                <span className="inline-flex items-center rounded-none bg-rose-50 border border-rose-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-rose-800">
                  Out of Stock
                </span>
              ) : isLowStock ? (
                <span className="inline-flex items-center rounded-none bg-amber-50 border border-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-800">
                  Only {product.stock} Left
                </span>
              ) : (
                <span className="inline-flex items-center rounded-none bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-800">
                  In Stock
                </span>
              )}
            </div>

            <button
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product)}
              className={`flex items-center space-x-1.5 px-4.5 py-2 rounded-none text-[10px] font-bold tracking-widest uppercase transition-all border ${
                isOutOfStock
                  ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-slate-950 hover:bg-slate-800 text-white border-slate-950 cursor-pointer shadow-xs'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
