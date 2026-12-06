import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { showsApi } from '../services/api';
import type { ShowItem } from '../types';
import { formatPrice } from '../utils/calculator';

export const ShowDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [show, setShow] = useState<ShowItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [mediaMode, setMediaMode] = useState<'video' | 'photo'>('video');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    showsApi
      .getShowById(id)
      .then((data) => {
        setShow(data || null);
        if (data && !data.videoUrl) {
          setMediaMode('photo');
        } else {
          setMediaMode('video');
        }
      })
      .catch(() => setShow(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="w-full px-6 md:px-12 lg:px-16 py-24 text-center">
        <p className="font-mono-label text-zinc-500">ЗАГРУЗКА ПОСТАНОВКИ...</p>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="w-full px-6 md:px-12 lg:px-16 py-24 text-center space-y-4">
        <h1 className="font-editorial text-4xl uppercase">Номер не найден</h1>
        <Link
          to="/shows"
          className="inline-block bg-zinc-900 text-white text-xs font-bold px-6 py-3 rounded-full"
        >
          ← Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-14">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <Link to="/shows" className="font-mono-label text-zinc-600 hover:text-zinc-900">
          ← НАЗАД В КАТАЛОГ
        </Link>
        <span className="font-mono-label text-zinc-500">ACT CODE // {show.numberCode}</span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
        <h1 className="font-editorial text-5xl md:text-6xl uppercase">{show.title}</h1>
        <span className="font-editorial italic text-2xl md:text-3xl text-[#8CA4D0]">
          {show.subtitle}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#E2DCD5] border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMediaMode('video')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  mediaMode === 'video'
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                ▶ Видео-отрывок
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('photo')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  mediaMode === 'photo'
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                Фото костюмов
              </button>
            </div>

            <span className="bg-white px-4 py-2 rounded-full font-mono-label text-zinc-800">
              ⏱ ДЛИТЕЛЬНОСТЬ НОМЕРА: {show.duration}
            </span>
          </div>

          <div className="relative w-full h-[420px] md:h-[460px] rounded-xl overflow-hidden bg-zinc-950 flex items-center justify-center">
            <img
              src={show.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40 pointer-events-none"
            />

            {mediaMode === 'video' && show.videoUrl ? (
              <video
                key={show.videoUrl}
                src={show.videoUrl}
                poster={show.image}
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="auto"
                className="relative z-10 w-full h-full object-contain"
              />
            ) : (
              <img
                src={show.image}
                alt={show.title}
                className="relative z-10 w-full h-full object-contain"
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider mb-3">
                ОПИСАНИЕ И ТЕХНИЧЕСКИЙ РАЙДЕР
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {(show as any).description ||
                  'Авторская хореографическая постановка шоу-балета «Калиго» с профессиональным сценическим светом и эксклюзивными костюмами ручной работы.'}
              </p>
            </div>

            <div className="divide-y divide-zinc-100 border-t border-b border-zinc-100 text-xs">
              <div className="py-3.5 flex justify-between items-center gap-4">
                <span className="font-mono-label text-zinc-400">ТАЙМИНГ НОМЕРА:</span>
                <span className="font-bold text-zinc-900">{show.duration}</span>
              </div>
              <div className="py-3.5 flex justify-between items-center gap-4">
                <span className="font-mono-label text-zinc-400">СОСТАВ АРТИСТОВ:</span>
                <span className="font-bold text-zinc-900">{show.dancersRange}</span>
              </div>
              <div className="py-3.5 flex justify-between items-center gap-4">
                <span className="font-mono-label text-zinc-400">ПЛОЩАДКА:</span>
                <span className="font-bold text-zinc-900 text-right">{show.venue}</span>
              </div>
              <div className="py-3.5 flex justify-between items-center gap-4">
                <span className="font-mono-label text-zinc-400">УСЛОВИЯ ОПЛАТЫ:</span>
                <span className="font-bold text-[#7A93C4]">На площадке по договору</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900 flex items-center justify-between gap-4">
            <div>
              <span className="font-mono-label text-zinc-400 block">БАЗОВАЯ СТОИМОСТЬ</span>
              <span className="text-2xl md:text-3xl font-extrabold text-zinc-900">
                ОТ {formatPrice(show.price)}
              </span>
            </div>
            <Link
              to={`/calculator?showId=${show.id}`}
              className="bg-[#8CA4D0] hover:bg-[#7A93C4] text-white text-xs font-bold px-6 py-4 rounded-full transition whitespace-nowrap"
            >
              Рассчитать в смете ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};