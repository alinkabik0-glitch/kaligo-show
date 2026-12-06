import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { showsApi, type CostumeItem } from '../services/api';
import type { ShowItem } from '../types';
import { calculateEstimate, formatPrice } from '../utils/calculator';

export const CalculatorPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialShowId = searchParams.get('showId');
  const initialCostumeId = searchParams.get('costumeId');

  const [shows, setShows] = useState<ShowItem[]>([]);
  const [costumes, setCostumes] = useState<CostumeItem[]>([]);

  const [selectedShowIds, setSelectedShowIds] = useState<string[]>([]);
  const [selectedCostumeId, setSelectedCostumeId] = useState<string>('');
  const [welcomeHours, setWelcomeHours] = useState<number>(1);

  const [dancersCount, setDancersCount] = useState<number>(2);
  const [distanceKm, setDistanceKm] = useState<number>(0);
  const [eventDate, setEventDate] = useState<string>('2026-12-25');
  const [venueName, setVenueName] = useState<string>('');
  const [bookingResult, setBookingResult] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const savedUserRaw = localStorage.getItem('kaligo_user');
  const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;
  const isClient = savedUser && savedUser.role === 'CLIENT';

  useEffect(() => {
    Promise.all([showsApi.getAllShows(), showsApi.getCostumes()])
      .then(([showsData, costumesData]) => {
        setShows(showsData);
        setCostumes(costumesData);

        if (initialCostumeId && costumesData.some((c) => c.id === initialCostumeId)) {
          setSelectedCostumeId(initialCostumeId);
          setSelectedShowIds(
            initialShowId && showsData.some((s) => s.id === initialShowId) ? [initialShowId] : []
          );
        } else if (initialShowId && showsData.some((s) => s.id === initialShowId)) {
          setSelectedShowIds([initialShowId]);
        } else if (showsData.length > 0) {
          setSelectedShowIds([showsData[0].id]);
        }
      })
      .catch((err) => console.error(err));
  }, [initialShowId, initialCostumeId]);

  const toggleShow = (id: string) => {
    setSelectedShowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chosenShows = shows.filter((s) => selectedShowIds.includes(s.id));
  const chosenCostume = costumes.find((c) => c.id === selectedCostumeId);

  const {
    dancersMultiplier,
    showsSubtotal,
    welcomeSubtotal,
    transferCost,
    discount,
    finalTotal,
  } = calculateEstimate({
    showsBaseSum: chosenShows.reduce((acc, item) => acc + item.price, 0),
    showsCount: chosenShows.length,
    dancersCount,
    welcomeHourlyRate: chosenCostume ? chosenCostume.hourlyRate : 0,
    welcomeHours,
    distanceKm,
  });

  const handleBooking = async () => {
    if ((chosenShows.length === 0 && !chosenCostume) || !isClient) return;
    setSubmitting(true);

    const items = [
      ...chosenShows.map((s) => ({
        itemType: 'show',
        showId: s.id,
        dancersCount,
        hoursCount: 1,
        subtotal: Math.round(s.price * dancersMultiplier),
      })),
      ...(chosenCostume
        ? [
            {
              itemType: 'costume',
              costumeId: chosenCostume.id,
              dancersCount: 1,
              hoursCount: welcomeHours,
              subtotal: welcomeSubtotal,
            },
          ]
        : []),
    ];

    try {
      const res = await showsApi.createOrder({
        clientId: savedUser.id,
        eventDate,
        venueName: venueName.trim() || 'Площадка в г. Казань',
        distanceKm,
        totalAmount: finalTotal,
        items,
      });
      setBookingResult(res.orderId);
    } catch (err: any) {
      alert(err.message || 'Ошибка при отправке заявки');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-12">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <span className="font-mono-label text-zinc-500">ESTIMATE &amp; BOOKING // 2026</span>
        <span className="font-mono-label text-zinc-500">ON-SITE CONTRACT PAYMENT</span>
      </div>

      <h1 className="font-editorial text-5xl md:text-6xl uppercase mb-8">КАЛЬКУЛЯТОР СМЕТЫ</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider">
                1. Выберите шоу-номера ({chosenShows.length} выбрано)
              </h3>
              <span className="font-mono-label text-[#8CA4D0]">ОТ 2 НОМЕРОВ СКИДКА 10%</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
              {shows.map((show) => {
                const active = selectedShowIds.includes(show.id);
                return (
                  <button
                    key={show.id}
                    type="button"
                    onClick={() => toggleShow(show.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex justify-between items-center gap-2 ${
                      active
                        ? 'border-zinc-900 bg-[#FAF8F5] shadow-2xs'
                        : 'border-zinc-200 hover:border-zinc-400 bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase">{show.title}</p>
                      <p className="font-editorial italic text-xs text-zinc-500">{show.duration}</p>
                    </div>
                    <span className="text-xs font-extrabold text-[#7A93C4] whitespace-nowrap">
                      от {formatPrice(show.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider">
                2. Welcome-зона, анимация или интерактив (по желанию)
              </h3>
              {selectedCostumeId && (
                <button
                  type="button"
                  onClick={() => setSelectedCostumeId('')}
                  className="text-[11px] font-bold text-red-500 hover:underline cursor-pointer"
                >
                  Убрать welcome-зону
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {costumes.map((c) => {
                const active = selectedCostumeId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCostumeId(active ? '' : c.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'border-[#8CA4D0] bg-[#FAF8F5]'
                        : 'border-zinc-200 hover:border-zinc-400 bg-white'
                    }`}
                  >
                    <p className="text-xs font-extrabold text-zinc-900">{c.title}</p>
                    <p className="text-[11px] font-bold text-[#7A93C4] mt-2">
                      {formatPrice(c.hourlyRate)} / час
                    </p>
                  </button>
                );
              })}
            </div>

            {selectedCostumeId && (
              <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-xs font-bold">Длительность работы Welcome-зоны:</span>
                <div className="flex gap-2">
                  {[1, 2, 3].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setWelcomeHours(h)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                        welcomeHours === h ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {h} ч
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider">
              3. Состав труппы в танцах и логистика площадки
            </h3>

            <div>
              <div className="flex justify-between items-center text-xs font-bold mb-2">
                <span>Количество артисток в номере (базовая цена — от 2 чел.):</span>
                <div className="flex gap-1.5">
                  {[2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setDancersCount(num)}
                      className={`w-7 h-7 rounded-full text-xs font-bold cursor-pointer transition ${
                        dancersCount === num
                          ? 'bg-[#8CA4D0] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min="2"
                max="6"
                step="1"
                value={dancersCount}
                onChange={(e) => setDancersCount(Number(e.target.value))}
                className="w-full accent-[#8CA4D0] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>Дальность выезда за пределы г. Казань:</span>
                <span className="text-[#7A93C4]">
                  {distanceKm} км (+{formatPrice(transferCost)})
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="250"
                step="10"
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full accent-[#8CA4D0] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="font-mono-label text-zinc-400 block mb-1">ДАТА МЕРОПРИЯТИЯ</label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-4 py-2.5 text-xs"
                />
              </div>
              <div>
                <label className="font-mono-label text-zinc-400 block mb-1">
                  НАЗВАНИЕ ПЛОЩАДКИ / РЕСТОРАНА
                </label>
                <input
                  type="text"
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  placeholder="Например: Отель Сафар, Казань"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-4 py-2.5 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white/95 border border-zinc-900 rounded-2xl p-8 sticky top-8 space-y-6">
          <div>
            <span className="font-mono-label text-zinc-400">SUMMARY // ESTIMATE</span>
            <h3 className="text-xl font-extrabold uppercase mt-1">Предварительная смета</h3>
          </div>

          <div className="space-y-3 text-xs border-t border-b border-zinc-200 py-5 text-left">
            <div className="flex items-start justify-between gap-4">
              <span className="text-zinc-500">
                Шоу-номера ({chosenShows.length} шт.{chosenShows.length > 0 ? `, ${dancersCount} арт.` : ''}):
              </span>
              <span className="font-bold whitespace-nowrap shrink-0">
                {formatPrice(showsSubtotal)}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <span className="text-zinc-500">
                Welcome-зона {chosenCostume ? `(${chosenCostume.title}, ${welcomeHours} ч)` : '(не выбрана)'}:
              </span>
              <span className="font-bold whitespace-nowrap shrink-0">
                {formatPrice(welcomeSubtotal)}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <span className="text-zinc-500">Трансфер ({distanceKm} км):</span>
              <span className="font-bold whitespace-nowrap shrink-0">
                {formatPrice(transferCost)}
              </span>
            </div>

            {discount > 0 && (
              <div className="flex items-start justify-between gap-4 text-emerald-700 font-bold">
                <span>Пакетная скидка (10%):</span>
                <span className="whitespace-nowrap shrink-0">−{formatPrice(discount)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-xs font-extrabold uppercase">Итого к оплате на площадке:</span>
            <span className="text-3xl font-extrabold text-zinc-900">
              {formatPrice(finalTotal)}
            </span>
          </div>

          {!savedUser ? (
            <Link
              to="/profile"
              className="block w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-4 rounded-full transition text-center"
            >
              Войти или зарегистрироваться для бронирования ↗
            </Link>
          ) : isClient ? (
            <button
              type="button"
              disabled={submitting || (chosenShows.length === 0 && !chosenCostume)}
              onClick={handleBooking}
              className="w-full bg-[#8CA4D0] hover:bg-[#7A93C4] disabled:bg-zinc-300 text-white text-xs font-bold py-4 rounded-full transition cursor-pointer"
            >
              {submitting ? 'Сохраняем заявку в БД...' : 'Забронировать дату (оплата на месте) ↗'}
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-zinc-100 text-center text-xs text-zinc-600">
              Вы вошли как <b>{savedUser.role === 'ADMIN' ? 'Администратор' : 'Артист'}</b>. Бронирование доступно только клиентам.
            </div>
          )}

          {bookingResult && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
              <p className="text-xs font-extrabold text-emerald-800 uppercase">
                Заявка #{bookingResult} сохранена в вашем Личном кабинете!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};