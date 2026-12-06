import React from "react";

export const SkeletonGrid: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3].map((n) => (
      <div
        key={n}
        className="bg-white border border-zinc-200 rounded-2xl p-4 animate-pulse"
      >
        <div className="h-64 bg-zinc-200 rounded-xl mb-4" />
        <div className="h-4 bg-zinc-200 rounded w-1/2 mb-2" />
        <div className="h-3 bg-zinc-100 rounded w-3/4" />
      </div>
    ))}
  </div>
);

export const ErrorBlock: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <div className="bg-white border border-red-200 rounded-2xl p-8 text-center my-8">
    <p className="text-sm font-extrabold uppercase text-red-600 mb-2">
      Ошибка загрузки данных
    </p>
    <p className="font-editorial italic text-base text-zinc-600 mb-4">
      {message}
    </p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="bg-zinc-900 text-white text-xs font-bold px-6 py-2.5 rounded-full hover:bg-[#8CA4D0] transition cursor-pointer"
      >
        Повторить попытку
      </button>
    )}
  </div>
);

export const EmptyBlock: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center my-6">
    <p className="text-base font-extrabold uppercase tracking-wider mb-2">
      Номера не найдены
    </p>
    <p className="font-editorial italic text-zinc-500 mb-6">
      По выбранным критериям фильтрации постановок пока нет.
    </p>
    <button
      onClick={onReset}
      className="bg-[#8CA4D0] text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-[#7A93C4] transition cursor-pointer"
    >
      Сбросить фильтры
    </button>
  </div>
);
