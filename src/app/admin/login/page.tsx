// app/admin/login/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const ADMIN_CODE = "paradox2024";

export default function AdminLoginPage() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin-authenticated');
    if (isAuthenticated) {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 500));

    if (code === ADMIN_CODE) {
      localStorage.setItem('admin-authenticated', 'true');
      router.push('/admin');
    } else {
      setError('Invalid admin code. Please try again.');
    }
    setIsLoading(false);
  };

  const closeDialog = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/about-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            
            <motion.div
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-md bg-black/95 backdrop-blur-md z-50 rounded-2xl border border-white/20 shadow-2xl p-6 mx-4 md:mx-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-sm">P</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white md:text-lg">Admin Access</h2>
                    <p className="text-white/60 text-xs">Paradox City Control Panel</p>
                  </div>
                </div>
                <button
                  onClick={closeDialog}
                  className="text-white/70 hover:text-white transition-colors duration-200 text-2xl md:text-xl"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="admin-code" className="block text-white text-sm font-medium mb-3 md:text-xs">
                    Enter Admin Access Code
                  </label>
                  <input
                    type="password"
                    id="admin-code"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setError('');
                    }}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all duration-300 text-sm"
                    placeholder="Enter secret access code"
                    required
                    disabled={isLoading}
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-500/20 border border-red-500/30 rounded-lg p-3"
                  >
                    <p className="text-red-300 text-sm text-center">{error}</p>
                  </motion.div>
                )}

                <div className="p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                  <p className="text-yellow-300 text-xs text-center">
                    🔒 Restricted Access - Authorized Personnel Only
                  </p>
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading || !code.trim()}
                  className="w-full bg-white text-black py-4 px-4 rounded-lg font-medium text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 flex items-center justify-center gap-2"
                  whileHover={{ scale: !isLoading && code.trim() ? 1.02 : 1 }}
                  whileTap={{ scale: !isLoading && code.trim() ? 0.98 : 1 }}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Access Admin Panel</span>
                  )}
                </motion.button>
              </form>

              <div className="mt-6 pt-4 border-t border-white/20">
                <p className="text-white/50 text-xs text-center">
                  For authorized Paradox City administrators only
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}