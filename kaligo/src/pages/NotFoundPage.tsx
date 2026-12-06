import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <div className="w-full px-6 md:px-12 lg:px-16">
    <span className="font-mono-label text-[#8CA4D0]">ERROR 404</span>
    <h1 className="font-editorial text-7xl uppercase mt-2 mb-4">Страница не найдена</h1>
    <p className="font-editorial italic text-lg text-zinc-500 mb-8">
      Такого маршрута не существует. Вернитесь на главную сцену шоу-балета «Калиго».
    </p>
    <Link
      to="/"
      className="bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold px-8 py-4 rounded-full transition"
    >
      На главную ↗
    </Link>
  </div>
);