import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { showsApi, type CostumeItem } from '../services/api';
import { formatPrice } from '../utils/calculator';

export const WelcomeZonePage: React.FC = () => {
  const [costumes, setCostumes] = useState<CostumeItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    showsApi
      .getCostumes()
      .then((data) => setCostumes(data))
      .catch((err) => console.error('Ошибка загрузки Welcome-зоны:', err))
      .finally(() => setLoading(false));
  }, []);

  const defaultCalculatorLink =
    costumes.length > 0 ? `/calculator?costumeId=${costumes[0].id}` : '/calculator';

  return (
    <div className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-14">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <span className="font-mono-label text-zinc-500">HOSTESS &amp; PHOTOZONE // 2026</span>
        <span className="font-mono-label text-zinc-500">WELCOME COSTUMES</span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
        <h1 className="font-editorial text-5xl md:text-6xl uppercase">WELCOME-ЗОНА</h1>
        <span className="font-editorial italic text-4xl md:text-5xl text-[#8CA4D0]">
          &amp; Встреча гостей
        </span>
      </div>

      <div className="bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-6 md:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2">
          <span className="font-mono-label text-[#8CA4D0]">ФОРМАТЫ РАБОТЫ АРТИСТОВ</span>
          <h2 className="text-lg md:text-xl font-extrabold uppercase text-zinc-900">
            Атмосфера праздника с первой минуты появления гостей
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Артистки в дизайнерских костюмах встречают гостей у входа и на фотозоне, помогают
            сориентироваться в зале, проводят танцевальные интерактивы и сопровождают первый танец
            молодожёнов. Для встречи иногородних делегаций и национальных торжеств доступен формат
            приветствия с татарским чак-чаком.
          </p>
        </div>

        <div className="lg:col-span-4 bg-[#FAF8F5] border border-zinc-200 rounded-xl p-5 flex flex-col justify-between space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Минимальный заказ:</span>
            <span className="font-extrabold text-zinc-900">от 1 часа</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Оплата:</span>
            <span className="font-extrabold text-zinc-900">почасовой тариф</span>
          </div>
          <Link
            to={defaultCalculatorLink}
            className="w-full bg-[#8CA4D0] hover:bg-[#7A93C4] text-white text-xs font-bold py-3 rounded-full transition text-center mt-1"
          >
            Рассчитать в калькуляторе ↗
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <p className="font-mono-label text-zinc-500">ЗАГРУЗКА ОБРАЗОВ WELCOME-ЗОНЫ...</p>
        </div>
      ) : costumes.length === 0 ? (
        <div className="bg-white/95 border border-zinc-200 rounded-2xl p-12 text-center">
          <p className="text-sm text-zinc-500">Образы Welcome-зоны пока не добавлены в базу данных.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {costumes.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs hover:-translate-y-1 transition"
            >
              <div>
                <div className="relative h-80 rounded-xl overflow-hidden bg-zinc-100 mb-4">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full font-mono-label text-zinc-900">
                    ДОСТУПНО: {item.availableCount} ОБР.
                  </span>
                </div>

                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 px-1">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed px-1 mt-2">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-zinc-100 px-1 flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono-label text-zinc-400 block">ТАРИФ</span>
                  <span className="text-base font-extrabold text-zinc-900">
                    {formatPrice(item.hourlyRate)} / час
                  </span>
                </div>
                <Link
                  to={`/calculator?costumeId=${item.id}`}
                  className="bg-zinc-900 hover:bg-[#8CA4D0] text-white text-[11px] font-bold px-5 py-2.5 rounded-full transition whitespace-nowrap"
                >
                  В смету ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};