import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { ShowItem } from "../types";
import { showsApi } from "../services/api";
import { SkeletonGrid, ErrorBlock, EmptyBlock } from "../components/ui/States";

export const ShowsPage: React.FC = () => {
  const [shows, setShows] = useState<ShowItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("ALL");

  const loadShows = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await showsApi.getAllShows();
      setShows(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка сети");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShows();
  }, []);

  const filtered = shows.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase());
    const matchesTag = activeTag === "ALL" || item.eventTag.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="w-full px-6 md:px-12 lg:px-16">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <span className="font-mono-label text-zinc-500">
          CATALOG // STAGE REPERTOIRE
        </span>
        <span className="font-mono-label text-zinc-500">
          {shows.length} ACTS AVAILABLE
        </span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
        <h1 className="font-editorial text-5xl md:text-6xl uppercase">
          ШОУ-ПРОГРАММЫ
        </h1>
        <span className="font-editorial italic text-4xl md:text-5xl text-[#8CA4D0]">
          &amp; Постановки
        </span>
      </div>
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по названию или стилю..."
          className="bg-white border border-zinc-200 rounded-full px-5 py-2.5 text-xs w-full md:w-72 focus:outline-none focus:border-[#8CA4D0]"
        />
      </div>

      {loading && <SkeletonGrid />}
      {!loading && error && <ErrorBlock message={error} onRetry={loadShows} />}
      {!loading && !error && filtered.length === 0 && (
        <EmptyBlock
          onReset={() => {
            setSearch("");
            setActiveTag("ALL");
          }}
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <div className="h-64 rounded-xl overflow-hidden mb-4 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full font-mono-label text-[10px]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="text-base font-extrabold uppercase tracking-wider">
                  {item.title}
                </h3>
                <p className="font-editorial italic text-base text-[#7A93C4] mt-0.5">
                  {item.subtitle}
                </p>
                <p className="text-xs text-zinc-500 mt-2">
                  Состав: {item.dancersRange}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-sm font-extrabold">
                  ОТ {item.price.toLocaleString("ru-RU")} ₽
                </span>
                <Link
                  to={`/shows/${item.id}`}
                  className="bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold px-5 py-2.5 rounded-full transition"
                >
                  Подробнее
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
