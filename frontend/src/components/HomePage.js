import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HomePage = () => {
  return (
    <div className="pt-28 pb-20 px-6 bg-gradient-to-b from-white to-slate-100">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
          Карта азиатских мест в России
        </h1>

        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
          Рестораны, магазины, культурные центры — всё в одном месте.
          Исследуй азиатскую культуру рядом с тобой.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 rounded-xl 
                     bg-red-500 hover:bg-red-600 text-white text-lg font-semibold
                     shadow-lg transition"
        >
          Перейти к карте
        </Link>
      </motion.div>
    </div>
  );
};

export default HomePage;
