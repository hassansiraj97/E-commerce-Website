import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Unlock, Eye, EyeOff, ShieldCheck, Cpu } from 'lucide-react';

interface AdminLoginFormProps {
  adminPassword: string;
  onLoginSuccess: () => void;
}

export default function AdminLoginForm({ adminPassword, onLoginSuccess }: AdminLoginFormProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Simulate small secure delay for high-fidelity interactive feel
    setTimeout(() => {
      if (password === adminPassword) {
        onLoginSuccess();
      } else {
        setError('Invalid administrative key. Please double-check credentials.');
        setIsSubmitting(false);
      }
    }, 400);
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white border border-gray-200 shadow-xl rounded-none overflow-hidden"
      >
        {/* Sleek tech header banner */}
        <div className="bg-slate-950 text-white p-8 relative overflow-hidden">
          {/* Subtle grid accent */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-20" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="bg-white/10 p-3 rounded-none border border-white/20 mb-4">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold tracking-tight uppercase">Administrative Portal</h2>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest mt-1.5 font-bold">
              Secure POS Database Gate
            </p>
          </div>
        </div>

        {/* Content & Form */}
        <div className="p-8">
          <p className="text-gray-500 text-xs font-light leading-relaxed mb-6 text-center">
            This workspace contains commercial inventories, pricing levels, and customer sales order files. Please input your administrator passkey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label 
                htmlFor="admin-password-field" 
                className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5"
              >
                Security Passkey
              </label>
              
              <div className="relative">
                <input
                  id="admin-password-field"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter administrative password"
                  className="block w-full px-3.5 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-none text-slate-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all text-xs font-mono"
                  autoFocus
                  required
                />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-rose-600 text-xs font-medium flex items-center space-x-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 flex-shrink-0 animate-ping" />
                <span>{error}</span>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-slate-950 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold text-xs uppercase tracking-widest rounded-none border border-slate-950 cursor-pointer flex items-center justify-center space-x-2 shadow-xs transition-all duration-200"
            >
              {isSubmitting ? (
                <span className="inline-block w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Verify Passkey</span>
                </>
              )}
            </button>
          </form>

          {/* User-friendly guidance note */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-start gap-3 bg-gray-50 p-4 border border-gray-200/50">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold text-slate-700 block uppercase tracking-wider">
                Default Developer Password
              </span>
              <p className="text-gray-500 text-[10px] font-light leading-relaxed mt-1">
                To simplify initial testing and checkout customization, the default administrative password is set to <strong className="font-bold font-mono text-slate-900 bg-white border border-gray-200 px-1 py-0.5 rounded-sm">admin</strong>. You can update this security key anytime from inside the Back-Office settings.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
