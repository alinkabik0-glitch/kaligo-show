import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full px-6 md:px-12 lg:px-16 pt-16 pb-20 mt-28 border-t border-zinc-300/80 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14">
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-extrabold uppercase tracking-[0.2em] text-zinc-900">
              KALIGO
            </span>
            <span className="font-editorial italic text-xl text-[#8CA4D0]">
              show
            </span>
          </div>
          <p className="font-editorial italic text-lg text-zinc-600 max-w-md">
            Профессиональный шоу-балет высокой эстетики. Сценические
            перформансы, встреча гостей и авторские костюмы.
          </p>
        </div>

        <div className="md:col-span-4 space-y-3">
          <span className="font-mono-label text-zinc-400 block mb-4">
            НАВИГАЦИЯ
          </span>
          <div className="flex flex-col gap-3 text-sm font-semibold text-zinc-700">
            <Link to="/shows" className="hover:text-[#7A93C4] transition w-fit">
              Каталог шоу-программ
            </Link>
            <Link
              to="/welcome"
              className="hover:text-[#7A93C4] transition w-fit"
            >
              Костюмы и Welcome-зона
            </Link>
            <Link
              to="/calculator"
              className="hover:text-[#7A93C4] transition w-fit"
            >
              Калькулятор стоимости
            </Link>
            <Link
              to="/profile"
              className="hover:text-[#7A93C4] transition w-fit"
            >
              Личный кабинет
            </Link>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <span className="font-mono-label text-zinc-400 block mb-4">
            ЛОКАЦИЯ И СВЯЗЬ
          </span>
          <p className="text-sm font-bold text-zinc-900">
            Казань • Республика Татарстан
          </p>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Выезд труппы по всему Поволжью по предварительному согласованию
            райдера.
          </p>
          <p className="text-sm font-extrabold text-[#7A93C4] pt-2">
            +7 (922) 918-94-33
          </p>
        </div>
      </div>

      <div className="pt-8 border-t border-zinc-200/80 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-mono-label text-zinc-400">
          © 2026 KALIGO DANCE COMPANY.
        </span>
        <span className="font-mono-label text-zinc-400">
          DESIGNED FOR EVENT INDUSTRY
        </span>
      </div>
    </footer>
  );
};
