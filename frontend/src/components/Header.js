import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Карта', to: '/' },
    { label: 'О проекте', to: '/about' },
    { label: 'Предложить место', to: '/suggest' },
    //{ label: 'Админ', to: '/admin' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 
                 bg-white/70 backdrop-blur-xl shadow-sm
                 border-b border-white/40"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Логотип */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Камсамнида
        </Link>

        {/* Навигация */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium transition ${
                  active
                    ? 'text-red-600'
                    : 'text-slate-700 hover:text-red-500'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Мобильное меню (пока заглушка) */}
        <div className="md:hidden text-slate-700">
          ☰
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
