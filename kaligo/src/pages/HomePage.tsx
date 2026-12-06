import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { showsApi } from "../services/api";
import type { ShowItem } from "../types";

export const HomePage: React.FC = () => {
  const [shows, setShows] = useState<ShowItem[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [galleryOffset, setGalleryOffset] = useState(0);
  const [reviewOffset, setReviewOffset] = useState(0);

  useEffect(() => {
    Promise.all([showsApi.getAllShows(), showsApi.getReviews()])
      .then(([showsData, reviewsData]) => {
        setShows(showsData || []);
        setReviews(reviewsData || []);
      })
      .catch((err) => {
        console.error("Ошибка загрузки данных с сервера:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handlePrevGallery = () => {
    if (shows.length === 0) return;
    setGalleryOffset((prev) => (prev - 1 + shows.length) % shows.length);
  };

  const handleNextGallery = () => {
    if (shows.length === 0) return;
    setGalleryOffset((prev) => (prev + 1) % shows.length);
  };

  const visibleGallery =
    shows.length > 0
      ? Array.from({ length: Math.min(4, shows.length) }, (_, i) => {
          return shows[(galleryOffset + i) % shows.length];
        })
      : [];

  const handlePrevReview = () => {
    if (reviews.length === 0) return;
    setReviewOffset((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNextReview = () => {
    if (reviews.length === 0) return;
    setReviewOffset((prev) => (prev + 1) % reviews.length);
  };

  const visibleReviews =
    reviews.length > 0
      ? Array.from({ length: Math.min(3, reviews.length) }, (_, i) => {
          return reviews[(reviewOffset + i) % reviews.length];
        })
      : [];

  return (
    <div className="w-full">
      <section className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-14">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
          <span className="font-mono-label text-zinc-500">
            N° 01 — ARCHIVE // 2026
          </span>
          <span className="font-mono-label text-zinc-500">
            KAZAN • TATARSTAN
          </span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
          <h1 className="font-editorial text-5xl md:text-7xl xl:text-[82px] font-normal tracking-tight text-zinc-900 uppercase leading-none">
            ШОУ-БАЛЕТ "КАЛИГО"
          </h1>
          <span className="font-editorial italic text-5xl md:text-7xl xl:text-[82px] font-semibold text-[#8CA4D0] leading-none">
            &amp; Яркие образы
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-7 shadow-xs flex flex-col justify-between min-h-[360px]">
            <div>
              <h3 className="text-xs font-extrabold tracking-widest uppercase mb-3">
                AURA DE KALIGO
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Танцевальный проект высокой эстетики. Создаем кутюрные
                сценические перформансы и стилизованные арт-зоны для частных и
                светских событий.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-zinc-100 grid grid-cols-2 gap-3">
              <Link
                to="/shows"
                className="bg-[#8CA4D0] hover:bg-[#7A93C4] text-white text-xs font-bold py-3.5 px-3 rounded-full transition text-center whitespace-nowrap"
              >
                Программа ↗
              </Link>
              <Link
                to="/calculator"
                className="bg-[#EFECE6] hover:bg-zinc-200 text-zinc-900 text-xs font-bold py-3.5 px-3 rounded-full transition text-center whitespace-nowrap"
              >
                Калькулятор
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#E2DCD5] border border-zinc-900 rounded-2xl p-2.5 h-[410px] md:h-[450px] shadow-xs">
            <div className="w-full h-full rounded-xl overflow-hidden">
              <img
                src="https://storage.yandexcloud.net/kaligo/photo_2026-11-04_01-46-28.jpg"
                alt="Калиго Световое Шоу"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="w-full bg-white border border-zinc-200 rounded-xl p-3.5 shadow-md rotate-2 relative">
              <div className="w-24 h-5 bg-yellow-200/80 rounded-xs absolute -top-2.5 left-1/2 -translate-x-1/2" />
              <div className="h-56 rounded-lg overflow-hidden mb-3">
                <img
                  src="https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg"
                  alt="New Season"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-extrabold uppercase tracking-wider">
                NEW SEASON '26
              </p>
              <p className="font-editorial italic text-sm text-zinc-500">
                20+ авторских образов
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full bg-[#8CA4D0] py-4 overflow-hidden">
        <p className="text-white text-xs font-extrabold tracking-[0.25em] uppercase whitespace-nowrap text-center">
          ✦ KALIGO DANCE COMPANY • COSTUMES • EVENT ENTERTAINMENT • MODERN
          CABARET • HIGH FASHION PERFORMANCE • DISCO • CAN-CAN • ELVIS • MAMBO •
          WILD WEST ✦
        </p>
      </div>

      <section className="w-full px-6 md:px-12 lg:px-16 pt-16 pb-12">
        <span className="font-mono-label text-zinc-400">
          GALLERY &amp; SHOWCASE
        </span>
        <div className="flex flex-wrap justify-between items-center gap-4 mt-1 mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight">
            Кадры с последних событий
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={handlePrevGallery}
                className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-sm hover:bg-zinc-100 transition cursor-pointer"
              >
                ←
              </button>
              <button
                onClick={handleNextGallery}
                className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center text-sm hover:bg-[#8CA4D0] transition cursor-pointer"
              >
                →
              </button>
            </div>
            <Link to="/shows" className="text-xs font-bold hover:underline">
              Смотреть все ({shows.length}) →
            </Link>
          </div>
        </div>

        {loading ? (
          <p className="font-mono-label text-zinc-500 py-8">
            ЗАГРУЗКА КАТАЛОГА ИЗ POSTGRESQL...
          </p>
        ) : visibleGallery.length === 0 ? (
          <p className="text-xs text-zinc-500 py-8">
            Постановки не найдены. Убедитесь, что сервер запущен.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleGallery.map((item) => (
              <Link
                to={`/shows/${item.id}`}
                key={`${item.id}-${galleryOffset}`}
                className="bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-3.5 hover:-translate-y-1 transition shadow-2xs"
              >
                <div className="h-80 rounded-xl overflow-hidden mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider px-1">
                  {item.title}
                </h3>
                <p className="font-editorial italic text-sm text-[#7A93C4] px-1 mt-0.5">
                  {item.subtitle}
                </p>
                <p className="font-mono-label text-zinc-400 px-1 mt-1 pb-2">
                  {item.eventTag}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="w-full px-6 md:px-12 lg:px-16 pt-12 pb-8">
        <span className="font-mono-label text-zinc-400">SHOW COLLECTION</span>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 mb-8">
          Каталог постановок
        </h2>

        <div className="border-t-[1.5px] border-zinc-900">
          {shows.slice(0, 8).map((show) => (
            <div
              key={show.id}
              className="py-6 border-b border-zinc-200 last:border-b-[1.5px] last:border-zinc-900 grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-2 hover:bg-white/60 transition"
            >
              <span className="md:col-span-1 font-mono-label text-zinc-400">
                {show.numberCode}
              </span>
              <h3 className="md:col-span-3 text-xl font-extrabold uppercase tracking-wider">
                {show.title}
              </h3>
              <p className="md:col-span-4 font-editorial italic text-lg text-zinc-500">
                {show.subtitle}
              </p>
              <span className="md:col-span-2 text-xs text-zinc-700">
                {show.dancersRange}
              </span>
              <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-5">
                <span className="text-sm font-extrabold uppercase whitespace-nowrap">
                  ОТ {show.price.toLocaleString("ru-RU")} ₽
                </span>
                <Link
                  to={`/shows/${show.id}`}
                  className="bg-zinc-900 hover:bg-[#8CA4D0] text-white text-[11px] font-bold px-5 py-2.5 rounded-full transition whitespace-nowrap"
                >
                  Детали ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full px-6 md:px-12 lg:px-16 pt-12 pb-8">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
          <div>
            <span className="font-mono-label text-zinc-400">
              CLIENT FEEDBACK // POSTGRESQL ({reviews.length})
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-1">
              Отзывы организаторов и гостей
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={handlePrevReview}
                className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-sm hover:bg-zinc-100 transition cursor-pointer"
              >
                ←
              </button>
              <button
                onClick={handleNextReview}
                className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center text-sm hover:bg-[#8CA4D0] transition cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {visibleReviews.length === 0 ? (
          <p className="text-xs text-zinc-500 py-6">
            Отзывы загружаются из базы данных...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleReviews.map((rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-extrabold tracking-widest text-[#8CA4D0]">
                      {"★".repeat(rev.rating || 5)}
                    </span>
                    <span className="font-mono-label text-zinc-400">
                      {rev.createdAt
                        ? new Date(rev.createdAt).toLocaleDateString("ru-RU")
                        : ""}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed mb-6">
                    «{rev.text}»
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100">
                  <p className="text-xs font-extrabold uppercase text-zinc-900">
                    {rev.author}
                  </p>
                  <p className="font-editorial italic text-sm text-[#7A93C4] mt-0.5">
                    {rev.eventTitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};