import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <div className="pt-28 pb-20 px-6 bg-gradient-to-b from-white to-slate-100 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          О проекте
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed mb-8">
          Камсамнида — это интерактивная карта корейских мест в России: рестораны,
          магазины, культурные центры и многое другое. Мы собираем информацию,
          чтобы помочь людям находить азиатскую культуру рядом с собой.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Миссия</h3>
            <p className="text-slate-600 text-sm">
              Объединить корейские места в одном удобном сервисе.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Сообщество</h3>
            <p className="text-slate-600 text-sm">
              Любой пользователь может предложить новое место.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Развитие</h3>
            <p className="text-slate-600 text-sm">
              Мы постоянно улучшаем карту и добавляем новые функции.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutSection;
