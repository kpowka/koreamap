import React from 'react';
import { motion } from 'framer-motion';
import MapView from './MapView'; // Твой существующий MapView, но без хедера (фильтры внутри)

const MapSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, type: 'spring' }}
      className="h-[700px] relative overflow-hidden rounded-t-3xl shadow-inner"
    >
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white/90 px-6 py-2 rounded-full shadow">
        <h2 className="text-xl font-bold text-primary">Интерактивная карта</h2>
      </div>
      <MapView />
    </motion.section>
  );
};

export default MapSection;