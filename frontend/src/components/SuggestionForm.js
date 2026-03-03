import React, { useState } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';

const SuggestionForm = () => {
  const [data, setData] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/suggestions', {
        ...data,
        lat: parseFloat(data.lat),
        lng: parseFloat(data.lng),
      });
      alert('Предложение отправлено!');
    } catch (err) {
      alert('Ошибка при отправке');
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 bg-gradient-to-b from-white to-slate-100 min-h-screen">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-slate-200"
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Предложить новое место
        </h2>

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Название"
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-slate-300 bg-white"
          />

          <input
            name="category"
            placeholder="Категория (restaurant, market, center)"
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-slate-300 bg-white"
          />

          <input
            name="lat"
            type="number"
            placeholder="Широта"
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-slate-300 bg-white"
          />

          <input
            name="lng"
            type="number"
            placeholder="Долгота"
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-slate-300 bg-white"
          />

          <textarea
            name="description"
            placeholder="Описание"
            onChange={handleChange}
            className="w-full p-3 rounded-xl border border-slate-300 bg-white h-28"
          />

          <button
            type="submit"
            className="w-full p-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold shadow-md"
          >
            Отправить
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default SuggestionForm;
