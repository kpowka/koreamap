import React, { useEffect, useRef, useState, useMemo } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { motion } from 'framer-motion';
import api from '../services/api';
import axios from 'axios';

const MAP_STYLE = "https://tiles.stadiamaps.com/styles/alidade_smooth.json";


const categoryLabel = (category) => {
  switch (category) {
    case 'restaurant': return 'Кафе / Ресторан';
    case 'market': return 'Магазин';
    case 'park': return 'Парк';
    case 'japanese': return 'Японское';
    case 'chinese': return 'Китайское';
    case 'korean': return 'Корейское';
    case 'thai': return 'Тайское';
    default: return 'Другое';
  }
};

const MapView = () => {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);

  const [places, setPlaces] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [popupInfo, setPopupInfo] = useState(null);

  const [center, setCenter] = useState([37.6173, 55.7558]);
  const [zoom, setZoom] = useState(10);

  useEffect(() => {
    api.get('/places').then((res) => setPlaces(res.data || []));
  }, []);

  const filteredPlaces = useMemo(
    () => places.filter((p) => filter === 'all' || p.category === filter),
    [places, filter]
  );

  useEffect(() => {
    if (mapRef.current) return;

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: MAP_STYLE,
      center,
      zoom,
    });
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.setCenter(center);
    mapRef.current.setZoom(zoom);

    document.querySelectorAll('.marker').forEach((m) => m.remove());

    filteredPlaces.forEach((place) => {
      const el = document.createElement('div');
      el.className = 'marker';
      el.style.width = '14px';
      el.style.height = '14px';
      el.style.background = '#dc2626';
      el.style.borderRadius = '50%';
      el.style.border = '2px solid white';
      el.style.cursor = 'pointer';

      el.onclick = () => setPopupInfo(place);

      new maplibregl.Marker(el)
        .setLngLat([place.lng, place.lat])
        .addTo(mapRef.current);
    });

  }, [filteredPlaces, center, zoom]);

  const handleSearch = async () => {
    if (!search.trim()) return;
    try {
      const res = await axios.get(
        `${process.env.OSM_API_ENDPOINT}?q=${encodeURIComponent(search)}&format=json&limit=1`
      );
      if (res.data.length > 0) {
        const { lat, lon } = res.data[0];
        setCenter([parseFloat(lon), parseFloat(lat)]);
        setZoom(12);
      }
    } catch (err) {
      console.error('Ошибка геокодирования:', err);
    }
  };

  return (
    <div className="h-screen w-screen relative bg-slate-950 text-slate-900">

      {/* Верхняя панель */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-4 left-1/2 -translate-x-1/2 z-40 
                   w-[94%] max-w-4xl px-4 py-3 rounded-2xl 
                   bg-white/85 backdrop-blur shadow-lg 
                   flex items-center gap-3"
      >
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        >
          <option value="all">Все категории</option>
          <option value="restaurant">Кафе / Рестораны</option>
          <option value="market">Магазины</option>
          <option value="park">Парки</option>
          <option value="japanese">Японское</option>
          <option value="chinese">Китайское</option>
          <option value="korean">Корейское</option>
          <option value="thai">Тайское</option>
        </select>

        <input
          type="text"
          placeholder="Поиск по адресу или городу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        />

        <button
          onClick={handleSearch}
          className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 
                     text-white text-sm font-medium shadow-sm"
        >
          Поиск
        </button>
      </motion.div>

      {/* Боковая панель */}
      <motion.div
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="hidden lg:flex flex-col absolute left-4 top-24 bottom-4 z-30 
                   w-96 bg-white/90 backdrop-blur rounded-3xl shadow-xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-slate-200">
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Найдено мест
          </div>
          <div className="text-lg font-semibold text-slate-900">
            {filteredPlaces.length}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
          {filteredPlaces.map((place) => (
            <button
              key={place.id}
              onClick={() => {
                setCenter([place.lng, place.lat]);
                setZoom(13);
              }}
              className="w-full text-left rounded-2xl bg-slate-50 hover:bg-slate-100 
                         border border-slate-200 p-3 flex gap-3 transition"
            >
              {place.photo_url && (
                <img
                  src={place.photo_url}
                  alt={place.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
              )}
              <div>
                <div className="text-[11px] uppercase text-slate-500">
                  {categoryLabel(place.category)}
                </div>
                <div className="font-semibold text-slate-900 text-sm">
                  {place.name}
                </div>
                <div className="text-xs text-slate-600 line-clamp-2">
                  {place.description}
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* КАРТА */}
      <div ref={mapContainer} className="h-full w-full z-10" />

      {/* Попап */}
      {popupInfo && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 
                        bg-white p-4 rounded-2xl shadow-xl w-64">
          {popupInfo.photo_url && (
            <img
              src={popupInfo.photo_url}
              alt={popupInfo.name}
              className="w-full h-28 rounded-xl object-cover mb-2"
            />
          )}
          <div className="text-[11px] uppercase text-slate-500 mb-1">
            {categoryLabel(popupInfo.category)}
          </div>
          <div className="font-semibold text-slate-900 mb-1">
            {popupInfo.name}
          </div>
          <div className="text-xs text-slate-600 mb-1">
            {popupInfo.description}
          </div>
          <button
            onClick={() => setPopupInfo(null)}
            className="mt-2 text-sm text-red-500"
          >
            Закрыть
          </button>
        </div>
      )}

      {/* Плавающая кнопка */}
      <a
        href="/suggest"
        className="absolute bottom-6 right-6 z-40 px-4 py-2 rounded-full 
                   bg-amber-400 hover:bg-amber-500 text-slate-900 text-sm 
                   font-semibold shadow-lg"
      >
        Предложить место
      </a>
    </div>
  );
};

export default MapView;
