import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import api from '../services/api';
import LoginForm from './LoginForm';
import PlaceForm from './PlaceForm';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const AdminPanel = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState('');
  const [stats, setStats] = useState({});
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      api.get('/stats').then(res => setStats(res.data));
      api.get('/places').then(res => setPlaces(res.data));
    }
  }, [token]);

  if (!loggedIn) {
    return <LoginForm onLogin={(t) => { setToken(t); setLoggedIn(true); }} />;
  }

  const chartData = {
    labels: ['Январь', 'Февраль', 'Март'], // Пример
    datasets: [
      {
        label: 'Просмотры',
        data: [stats.views || 0, 50, 100], // Замените на реальные
        borderColor: '#C8102E',
        backgroundColor: 'rgba(200, 16, 46, 0.5)',
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8">
      <h1 className="text-3xl font-bold mb-4">Панель администратора</h1>
      <div className="mb-8">
        <h2>Статистика</h2>
        <Line data={chartData} />
        <p>Всего мест: {stats.total_places}</p>
      </div>
      <PlaceForm onSubmit={(data) => api.post('/places', data).then(() => alert('Добавлено'))} />
      <h2>Список мест</h2>
      <ul>
        {places.map(place => (
          <li key={place.id} className="flex justify-between">
            {place.name} ({place.category})
            <div>
              <button onClick={() => api.put(`/places/${place.id}`, { ...place, name: 'Updated' })}>Редактировать</button>
              <button onClick={() => api.delete(`/places/${place.id}`)}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default AdminPanel;