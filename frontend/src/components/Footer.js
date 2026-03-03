import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-20 py-6 text-center text-sm text-slate-500">
      <div className="max-w-7xl mx-auto px-6">
        <p>KoreaMap © {new Date().getFullYear()}</p>
        <p className="mt-1">Сделано с любовью к корейской культуре 🇰🇷</p>
      </div>
    </footer>
  );
};

export default Footer;
