import React, { useEffect, useState } from 'react';
import { showsApi, type AuthUser, type CostumeItem } from '../services/api';
import type { ShowItem } from '../types';

export const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const raw = localStorage.getItem('kaligo_user');
    return raw ? JSON.parse(raw) : null;
  });

  // Форма входа / регистрации
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('client@kaligo.ru');
  const [password, setPassword] = useState('123456');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [authError, setAuthError] = useState('');

  // Данные из БД
  const [orders, setOrders] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [showsList, setShowsList] = useState<ShowItem[]>([]);
  const [costumesList, setCostumesList] = useState<CostumeItem[]>([]);
  const [artistsList, setArtistsList] = useState<any[]>([]);
  const [reviewsList, setReviewsList] = useState<any[]>([]);
  const [callbacksList, setCallbacksList] = useState<any[]>([]);

  // Вкладки Админа
  const [adminTab, setAdminTab] = useState<'orders' | 'shows' | 'welcome' | 'team' | 'reviews' | 'callbacks'>('orders');
  const [adminNotice, setAdminNotice] = useState('');

  // Отзыв клиента
  const [reviewEvent, setReviewEvent] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewSent, setReviewSent] = useState(false);

  // Форма шоу-номера (Админ)
  const [editingShowId, setEditingShowId] = useState<string | null>(null);
  const [showTitle, setShowTitle] = useState('');
  const [showSubtitle, setShowSubtitle] = useState('');
  const [showDescription, setShowDescription] = useState('');
  const [showDancers, setShowDancers] = useState('от 2 до 6 артисток');
  const [showDuration, setShowDuration] = useState('03:30 мин');
  const [showPrice, setShowPrice] = useState('');
  const [showImage, setShowImage] = useState('');
  const [showVideoUrl, setShowVideoUrl] = useState('');

  // Форма Welcome-зоны (Админ)
  const [editingCostumeId, setEditingCostumeId] = useState<string | null>(null);
  const [costumeTitle, setCostumeTitle] = useState('');
  const [costumeDescription, setCostumeDescription] = useState('');
  const [costumeRate, setCostumeRate] = useState('');
  const [costumeImage, setCostumeImage] = useState('');

  // Форма создания артиста и назначения расписания (Админ)
  const [newArtistName, setNewArtistName] = useState('');
  const [newArtistEmail, setNewArtistEmail] = useState('');
  const [newArtistPhone, setNewArtistPhone] = useState('');
  const [newArtistPassword, setNewArtistPassword] = useState('123456');

  const [schedType, setSchedType] = useState<'rehearsal' | 'event'>('rehearsal');
  const [schedTitle, setSchedTitle] = useState('');
  const [schedVenue, setSchedVenue] = useState('Репетиционный зал (ул. Пушкина, 46)');
  const [schedDate, setSchedDate] = useState('2026-12-12');
  const [schedCallTime, setSchedCallTime] = useState('18:45');
  const [schedStageTime, setSchedStageTime] = useState('19:00–21:00');
  const [schedCostume, setSchedCostume] = useState('Репетиционная форма');
  const [selectedArtistIds, setSelectedArtistIds] = useState<string[]>([]);

  const loadDashboardData = async (currentUser: AuthUser) => {
    try {
      if (currentUser.role === 'CLIENT') {
        const myOrders = await showsApi.getOrders(currentUser.id);
        setOrders(myOrders);
      } else if (currentUser.role === 'ARTIST') {
        const mySchedules = await showsApi.getSchedules(currentUser.id);
        setSchedules(mySchedules);
      } else if (currentUser.role === 'ADMIN') {
        const [allOrders, allShows, allCostumes, allArtists, allReviews, allCallbacks] = await Promise.all([
          showsApi.getOrders(),
          showsApi.getAllShows(),
          showsApi.getCostumes(),
          showsApi.getArtists(),
          showsApi.getReviews(),
          fetch('http://localhost:3000/api/callbacks')
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => []),
        ]);
        setOrders(allOrders);
        setShowsList(allShows);
        setCostumesList(allCostumes);
        setArtistsList(allArtists);
        setReviewsList(allReviews);
        setCallbacksList(allCallbacks);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (user) loadDashboardData(user);
  }, [user]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res =
        authMode === 'login'
          ? await showsApi.login(email, password)
          : await showsApi.register({ email, password, fullName, phone });

      localStorage.setItem('kaligo_token', res.token);
      localStorage.setItem('kaligo_user', JSON.stringify(res.user));
      window.dispatchEvent(new Event('kaligo-auth-change'));
      setUser(res.user);
    } catch (err: any) {
      setAuthError(err.message || 'Ошибка авторизации');
    }
  };

  const handleOrderStatus = async (orderId: string, status: 'CONFIRMED' | 'CANCELLED') => {
    await showsApi.updateOrderStatus(orderId, status);
    if (user) loadDashboardData(user);
  };

  const handleDeleteOrder = async (orderId: string) => {
    await showsApi.deleteOrder(orderId);
    if (user) loadDashboardData(user);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim() || !user) return;
    await showsApi.createReview({
      author: user.fullName,
      eventTitle: reviewEvent.trim() || 'Мероприятие в г. Казань',
      rating: 5,
      text: reviewText,
    });
    setReviewSent(true);
    setReviewText('');
    setReviewEvent('');
  };

  const handleSaveShow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showTitle.trim() || !showPrice.trim()) return;
    const payload = {
      title: showTitle.toUpperCase(),
      subtitle: showSubtitle || 'Авторская постановка шоу-балета Калиго',
      description: showDescription || 'Яркий танцевальный номер с дизайнерскими костюмами.',
      dancersRange: showDancers,
      duration: showDuration,
      price: Number(showPrice),
      image: showImage || 'https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg',
      videoUrl: showVideoUrl || null,
    };

    if (editingShowId) {
      await showsApi.updateShow(editingShowId, payload);
      setAdminNotice(`Номер «${payload.title}» обновлён.`);
    } else {
      await showsApi.createShow(payload);
      setAdminNotice(`Номер «${payload.title}» добавлен в каталог.`);
    }

    setEditingShowId(null);
    setShowTitle('');
    setShowSubtitle('');
    setShowDescription('');
    setShowPrice('');
    setShowImage('');
    setShowVideoUrl('');
    if (user) loadDashboardData(user);
  };

  const handleSaveCostume = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!costumeTitle.trim() || !costumeRate.trim()) return;
    const payload = {
      title: costumeTitle,
      theme: 'welcome',
      description: costumeDescription || 'Встреча гостей и фотозона.',
      hourlyRate: Number(costumeRate),
      imageUrl: costumeImage || 'https://storage.yandexcloud.net/kaligo/photo_2026-07-14_22-34-09.jpg',
    };

    if (editingCostumeId) {
      await showsApi.updateCostume(editingCostumeId, payload);
      setAdminNotice(`Welcome-зона «${payload.title}» обновлена.`);
    } else {
      await showsApi.createCostume(payload);
      setAdminNotice(`Welcome-зона «${payload.title}» добавлена.`);
    }

    setEditingCostumeId(null);
    setCostumeTitle('');
    setCostumeDescription('');
    setCostumeRate('');
    setCostumeImage('');
    if (user) loadDashboardData(user);
  };

  const handleCreateArtist = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await showsApi.createArtist({
        fullName: newArtistName,
        email: newArtistEmail,
        phone: newArtistPhone,
        password: newArtistPassword,
      });
      setAdminNotice(`Аккаунт артиста «${newArtistName}» создан (пароль: ${newArtistPassword}).`);
      setNewArtistName('');
      setNewArtistEmail('');
      setNewArtistPhone('');
      if (user) loadDashboardData(user);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleAssignSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedArtistIds.length === 0) {
      alert('Отметьте галочкой хотя бы одного артиста!');
      return;
    }
    await showsApi.createSchedule({
      scheduleType: schedType,
      title: schedTitle,
      venue: schedVenue,
      eventDate: schedDate,
      callTime: schedCallTime,
      stageTime: schedStageTime,
      assignedCostume: schedCostume,
      artistIds: selectedArtistIds,
    });
    setAdminNotice(`Событие «${schedTitle}» назначено выбранным артистам (${selectedArtistIds.length} чел.).`);
    setSchedTitle('');
    setSelectedArtistIds([]);
  };

  if (!user) {
    return (
      <div className="w-full px-6 md:px-12 lg:px-16 pt-12 pb-16 flex justify-center">
        <div className="w-full max-w-lg bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-xs space-y-6">
          <div className="text-center">
            <span className="font-mono-label text-[#8CA4D0]">KALIGO AUTH // SIGN IN</span>
            <h1 className="font-editorial text-4xl uppercase mt-1">
              {authMode === 'login' ? 'Вход в систему' : 'Регистрация клиента'}
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-zinc-100 p-1 rounded-full">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`py-2.5 rounded-full text-xs font-bold cursor-pointer transition ${
                authMode === 'login' ? 'bg-zinc-900 text-white' : 'text-zinc-600'
              }`}
            >
              Вход в кабинет
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={`py-2.5 rounded-full text-xs font-bold cursor-pointer transition ${
                authMode === 'register' ? 'bg-zinc-900 text-white' : 'text-zinc-600'
              }`}
            >
              Регистрация
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === 'register' && (
              <>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ваше ФИО или название агентства"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон: +7 (___) ___-__-__"
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs"
                />
              </>
            )}

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs"
            />

            {authError && (
              <p className="text-xs text-red-600 bg-red-50 py-2 px-4 rounded-xl text-center">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#8CA4D0] hover:bg-[#7A93C4] text-white text-xs font-bold py-3.5 rounded-full transition cursor-pointer"
            >
              {authMode === 'login' ? 'Войти в личный кабинет ↗' : 'Создать аккаунт клиента ↗'}
            </button>
          </form>

          {authMode === 'login' && (
            <div className="pt-4 border-t border-zinc-200 space-y-2">
              <span className="font-mono-label text-zinc-400 block text-center">
                ДЕМО-ДОСТУП ДЛЯ ПРОВЕРКИ РОЛЕЙ (ПАРОЛЬ: 123456)
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('client@kaligo.ru');
                    setPassword('123456');
                  }}
                  className="bg-[#FAF8F5] hover:bg-zinc-200 border border-zinc-200 py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                >
                  Клиент
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('artist@kaligo.ru');
                    setPassword('123456');
                  }}
                  className="bg-[#FAF8F5] hover:bg-zinc-200 border border-zinc-200 py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                >
                  Танцор
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@kaligo.ru');
                    setPassword('123456');
                  }}
                  className="bg-[#FAF8F5] hover:bg-zinc-200 border border-zinc-200 py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                >
                  Админ
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const eventSchedules = schedules.filter((s) => s.scheduleType === 'event');
  const rehearsalSchedules = schedules.filter((s) => s.scheduleType === 'rehearsal');

  return (
    <div className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-12">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <span className="font-mono-label text-zinc-500">
          ROLE: {user.role} // {user.email}
        </span>
        <span className="font-mono-label text-zinc-500">KAZAN • KALIGO SYSTEM</span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
        <h1 className="font-editorial text-4xl md:text-5xl uppercase">{user.fullName}</h1>
        <span className="bg-[#8CA4D0] text-white text-xs font-bold px-5 py-2 rounded-full">
          {user.role === 'CLIENT' && 'Кабинет Заказчика'}
          {user.role === 'ARTIST' && 'Кабинет Артиста труппы'}
          {user.role === 'ADMIN' && 'Панель Администратора'}
        </span>
      </div>

      {user.role === 'CLIENT' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-2">
              Мои заявки ({orders.length})
            </h3>
            {orders.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 text-center">
                У вас пока нет активных бронирований. Соберите программу в Калькуляторе сметы!
              </p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="p-5 rounded-xl bg-[#FAF8F5] border border-zinc-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-label text-[#8CA4D0]">
                        ДАТА: {new Date(order.eventDate).toLocaleDateString('ru-RU')}
                      </span>
                      <p className="text-xs font-extrabold uppercase mt-1">
                        ЗАЯВКА #{order.orderNumber} // {order.venueName}
                      </p>
                      <p className="font-editorial italic text-sm text-zinc-600 mt-0.5">
                        Позиций: {order.items?.length || 1} • Выезд: {order.distanceKm} км
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-bold px-4 py-1.5 rounded-full ${
                          order.status === 'CONFIRMED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.status === 'CANCELLED'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.status === 'CONFIRMED' && '✓ Подтверждена'}
                        {order.status === 'NEW' && '⏳ На согласовании'}
                        {order.status === 'CANCELLED' && '✕ Отменена'}
                      </span>
                      <span className="text-sm font-extrabold">{order.totalAmount.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/79229189433?text=Здравствуйте!%20Пишу%20по%20заявке%20${order.orderNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-800 text-[11px] font-bold px-3.5 py-1.5 rounded-full transition"
                      >
                        WhatsApp ↗
                      </a>
                      <a
                        href="https://t.me/kaligo_show"
                        target="_blank"
                        rel="noreferrer"
                        className="bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-800 text-[11px] font-bold px-3.5 py-1.5 rounded-full transition"
                      >
                        Telegram ↗
                      </a>
                    </div>

                    {order.status !== 'CANCELLED' ? (
                      <button
                        onClick={() => handleOrderStatus(order.id, 'CANCELLED')}
                        className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                      >
                        Отменить бронь
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="text-[11px] font-bold text-zinc-500 hover:text-red-600 hover:underline cursor-pointer"
                      >
                        Стереть из списка ✕
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-5 bg-white/95 border border-zinc-200 rounded-2xl p-6">
            <span className="font-mono-label text-zinc-400">ADD REVIEW // DB</span>
            <h3 className="text-sm font-extrabold uppercase tracking-wider mt-1 mb-4">
              Оставить отзыв на главную страницу
            </h3>
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <input
                type="text"
                value={reviewEvent}
                onChange={(e) => setReviewEvent(e.target.value)}
                placeholder="Мероприятие и площадка"
                className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs"
              />
              <textarea
                rows={4}
                required
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Ваш отзыв о выступлении..."
                className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl p-4 text-xs"
              />
              <button
                type="submit"
                className="w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-3.5 rounded-full transition cursor-pointer"
              >
                Опубликовать отзыв
              </button>
              {reviewSent && (
                <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 py-2.5 px-4 rounded-xl text-center">
                  Отзыв сохранён и добавлен в карусель на главной странице!
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      {user.role === 'ARTIST' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-2">
              Мои выезды на рабочие площадки ({eventSchedules.length})
            </h3>
            {eventSchedules.length === 0 ? (
              <p className="text-xs text-zinc-500">Назначенных выездов пока нет.</p>
            ) : (
              eventSchedules.map((item) => (
                <div key={item.id} className="p-5 rounded-xl bg-[#FAF8F5] border border-zinc-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono-label text-zinc-500">
                      {new Date(item.eventDate).toLocaleDateString('ru-RU')}
                    </span>
                    <span className="bg-[#C5D5F2] text-zinc-900 text-[11px] font-bold px-3.5 py-1 rounded-full">
                      Выход: {item.stageTime}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold uppercase">{item.venue}</p>
                  <p className="text-xs text-zinc-700">{item.title} • Сбор: <b>{item.callTime}</b></p>
                  <p className="text-xs text-[#7A93C4] font-semibold">Костюмы: {item.assignedCostume}</p>
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-5 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider mb-2">
              Мои репетиции ({rehearsalSchedules.length})
            </h3>
            {rehearsalSchedules.length === 0 ? (
              <p className="text-xs text-zinc-500">Назначенных репетиций пока нет.</p>
            ) : (
              rehearsalSchedules.map((item) => (
                <div key={item.id} className="p-4 rounded-xl border border-zinc-200 space-y-1">
                  <span className="font-mono-label text-[#8CA4D0]">
                    {new Date(item.eventDate).toLocaleDateString('ru-RU')} • {item.stageTime}
                  </span>
                  <p className="text-xs font-extrabold uppercase">{item.title}</p>
                  <p className="text-xs text-zinc-500">{item.venue} • {item.assignedCostume}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {user.role === 'ADMIN' && (
        <div className="space-y-8">
          <div className="flex flex-wrap gap-2 bg-white border border-zinc-200 p-1.5 rounded-full w-fit">
            {[
              { id: 'orders', label: `Заявки (${orders.length})` },
              { id: 'shows', label: `Шоу-программы (${showsList.length})` },
              { id: 'welcome', label: `Welcome-зона (${costumesList.length})` },
              { id: 'team', label: `Артисты и расписание (${artistsList.length})` },
              { id: 'reviews', label: `Отзывы (${reviewsList.length})` },
              { id: 'callbacks', label: `Звонки (${callbacksList.length})` },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setAdminTab(t.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  adminTab === t.id ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {adminNotice && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-6 py-3.5 rounded-2xl">
              {adminNotice}
            </div>
          )}

          {adminTab === 'orders' && (
            <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider">Все заявки клиентов</h3>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-xl bg-[#FAF8F5] border border-zinc-200 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono-label text-zinc-400">
                      #{order.orderNumber} • {new Date(order.eventDate).toLocaleDateString('ru-RU')}
                    </span>
                    <p className="text-xs font-extrabold uppercase mt-1">{order.venueName}</p>
                    <p className="text-xs text-zinc-600">
                      Клиент: {order.client?.fullName} ({order.client?.phone}) • <b>{order.totalAmount.toLocaleString('ru-RU')} ₽</b>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {order.status === 'NEW' && (
                      <button
                        onClick={() => handleOrderStatus(order.id, 'CONFIRMED')}
                        className="bg-[#8CA4D0] hover:bg-[#7A93C4] text-white text-[11px] font-bold px-4 py-2 rounded-full cursor-pointer"
                      >
                        Подтвердить ✓
                      </button>
                    )}
                    {order.status === 'CONFIRMED' && (
                      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-3.5 py-1.5 rounded-full">
                        ✓ Подтверждена
                      </span>
                    )}
                    {order.status !== 'CANCELLED' ? (
                      <button
                        onClick={() => handleOrderStatus(order.id, 'CANCELLED')}
                        className="bg-white border border-red-200 text-red-600 text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Отменить
                      </button>
                    ) : (
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="bg-red-600 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Удалить навсегда ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {adminTab === 'shows' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white/95 border border-zinc-200 rounded-2xl p-6 divide-y divide-zinc-200">
                {showsList.map((s) => (
                  <div key={s.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={s.image} alt={s.title} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="text-xs font-extrabold uppercase">
                          {s.numberCode}. {s.title} ({s.price.toLocaleString('ru-RU')} ₽)
                        </p>
                        <p className="text-xs text-zinc-500">{s.duration}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingShowId(s.id);
                          setShowTitle(s.title);
                          setShowSubtitle(s.subtitle);
                          setShowDescription((s as any).description || '');
                          setShowDancers(s.dancersRange);
                          setShowDuration(s.duration);
                          setShowPrice(String(s.price));
                          setShowImage(s.image);
                          setShowVideoUrl(s.videoUrl || '');
                        }}
                        className="bg-zinc-100 hover:bg-zinc-200 text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Редактировать 
                      </button>
                      <button
                        onClick={async () => {
                          await showsApi.deleteShow(s.id);
                          if (user) loadDashboardData(user);
                        }}
                        className="bg-red-50 text-red-600 text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Удалить ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSaveShow} className="lg:col-span-5 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-extrabold uppercase">
                  {editingShowId ? 'Редактировать номер' : 'Добавить новый номер'}
                </h3>
                <input required value={showTitle} onChange={(e) => setShowTitle(e.target.value)} placeholder="Название номера" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={showSubtitle} onChange={(e) => setShowSubtitle(e.target.value)} placeholder="Слоган номера" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <textarea rows={2} value={showDescription} onChange={(e) => setShowDescription(e.target.value)} placeholder="Полное описание" className="w-full bg-zinc-100 rounded-2xl px-4 py-2.5 text-xs" />
                <div className="grid grid-cols-2 gap-2">
                  <input value={showDuration} onChange={(e) => setShowDuration(e.target.value)} placeholder="Тайминг (03:30 мин)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                  <input value={showDancers} onChange={(e) => setShowDancers(e.target.value)} placeholder="Состав артистов" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                </div>
                <input type="number" required value={showPrice} onChange={(e) => setShowPrice(e.target.value)} placeholder="Стоимость (₽)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={showImage} onChange={(e) => setShowImage(e.target.value)} placeholder="Ссылка на фото" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={showVideoUrl} onChange={(e) => setShowVideoUrl(e.target.value)} placeholder="Ссылка на видео (.mp4)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <button type="submit" className="w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-3 rounded-full cursor-pointer">
                  {editingShowId ? 'Сохранить изменения' : 'Добавить номер +'}
                </button>
              </form>
            </div>
          )}

          {adminTab === 'welcome' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white/95 border border-zinc-200 rounded-2xl p-6 divide-y divide-zinc-200">
                {costumesList.map((c) => (
                  <div key={c.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase">{c.title}</p>
                      <p className="text-xs text-[#7A93C4] font-bold">{c.hourlyRate.toLocaleString('ru-RU')} ₽ / час</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingCostumeId(c.id);
                          setCostumeTitle(c.title);
                          setCostumeDescription(c.description);
                          setCostumeRate(String(c.hourlyRate));
                          setCostumeImage(c.imageUrl);
                        }}
                        className="bg-zinc-100 text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Редактировать 
                      </button>
                      <button
                        onClick={async () => {
                          await showsApi.deleteCostume(c.id);
                          if (user) loadDashboardData(user);
                        }}
                        className="bg-red-50 text-red-600 text-[11px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                      >
                        Удалить ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSaveCostume} className="lg:col-span-5 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-extrabold uppercase">
                  {editingCostumeId ? 'Редактировать Welcome-зону' : 'Добавить услугу Welcome-зоны'}
                </h3>
                <input required value={costumeTitle} onChange={(e) => setCostumeTitle(e.target.value)} placeholder="Название образа / услуги" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <textarea rows={2} value={costumeDescription} onChange={(e) => setCostumeDescription(e.target.value)} placeholder="Описание формата встречи гостей" className="w-full bg-zinc-100 rounded-2xl px-4 py-2.5 text-xs" />
                <input type="number" required value={costumeRate} onChange={(e) => setCostumeRate(e.target.value)} placeholder="Ставка в час (₽)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={costumeImage} onChange={(e) => setCostumeImage(e.target.value)} placeholder="Ссылка на фото" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <button type="submit" className="w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-3 rounded-full cursor-pointer">
                  {editingCostumeId ? 'Сохранить' : 'Добавить в БД +'}
                </button>
              </form>
            </div>
          )}

          {adminTab === 'team' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form onSubmit={handleCreateArtist} className="lg:col-span-5 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-extrabold uppercase">Создать аккаунт артиста</h3>
                <input required value={newArtistName} onChange={(e) => setNewArtistName(e.target.value)} placeholder="ФИО артистки" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input type="email" required value={newArtistEmail} onChange={(e) => setNewArtistEmail(e.target.value)} placeholder="Email для входа" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={newArtistPhone} onChange={(e) => setNewArtistPhone(e.target.value)} placeholder="Телефон" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input value={newArtistPassword} onChange={(e) => setNewArtistPassword(e.target.value)} placeholder="Пароль" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <button type="submit" className="w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-3 rounded-full cursor-pointer">
                  Зарегистрировать артиста +
                </button>
              </form>

              <form onSubmit={handleAssignSchedule} className="lg:col-span-7 bg-white/95 border border-zinc-200 rounded-2xl p-6 space-y-3">
                <h3 className="text-sm font-extrabold uppercase">Назначить репетицию или выезд</h3>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setSchedType('rehearsal')} className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${schedType === 'rehearsal' ? 'bg-zinc-900 text-white' : 'bg-zinc-100'}`}>Репетиция</button>
                  <button type="button" onClick={() => setSchedType('event')} className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${schedType === 'event' ? 'bg-[#8CA4D0] text-white' : 'bg-zinc-100'}`}>Выезд на площадку</button>
                </div>
                <input required value={schedTitle} onChange={(e) => setSchedTitle(e.target.value)} placeholder="Название (например: Прогон номера Бродвей)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <input required value={schedVenue} onChange={(e) => setSchedVenue(e.target.value)} placeholder="Адрес зала или площадки" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                <div className="grid grid-cols-3 gap-2">
                  <input type="date" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                  <input value={schedCallTime} onChange={(e) => setSchedCallTime(e.target.value)} placeholder="Сбор (18:30)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                  <input value={schedStageTime} onChange={(e) => setSchedStageTime(e.target.value)} placeholder="Время (19:00-21:00)" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />
                </div>
                <input value={schedCostume} onChange={(e) => setSchedCostume(e.target.value)} placeholder="Костюм / форма" className="w-full bg-zinc-100 rounded-full px-4 py-2.5 text-xs" />

                <div className="pt-2">
                  <span className="font-mono-label text-zinc-400 block mb-2">ВЫБЕРИТЕ АРТИСТОК ДЛЯ НАЗНАЧЕНИЯ:</span>
                  <div className="flex flex-wrap gap-2">
                    {artistsList.map((art) => {
                      const checked = selectedArtistIds.includes(art.id);
                      return (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() =>
                            setSelectedArtistIds((prev) =>
                              prev.includes(art.id) ? prev.filter((id) => id !== art.id) : [...prev, art.id]
                            )
                          }
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                            checked ? 'bg-[#8CA4D0] text-white border-[#8CA4D0]' : 'bg-white border-zinc-300'
                          }`}
                        >
                          {checked ? '✓ ' : '+ '}
                          {art.fullName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button type="submit" className="w-full bg-zinc-900 hover:bg-[#8CA4D0] text-white text-xs font-bold py-3 rounded-full cursor-pointer">
                  Назначить выбранным артистам ✓
                </button>
              </form>
            </div>
          )}

          {adminTab === 'reviews' && (
            <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6 divide-y divide-zinc-200">
              {reviewsList.map((r) => (
                <div key={r.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase">{r.author} — {r.eventTitle}</p>
                    <p className="text-xs text-zinc-600 mt-1">«{r.text}»</p>
                  </div>
                  <button
                    onClick={async () => {
                      await showsApi.deleteReview(r.id);
                      if (user) loadDashboardData(user);
                    }}
                    className="bg-red-50 text-red-600 text-[11px] font-bold px-4 py-2 rounded-full cursor-pointer shrink-0"
                  >
                    Удалить отзыв ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {adminTab === 'callbacks' && (
            <div className="bg-white/95 border border-zinc-200 rounded-2xl p-6 divide-y divide-zinc-200">
              <h3 className="text-sm font-extrabold uppercase tracking-wider pb-3">
                Заявки на обратный звонок со страницы «Контакты» ({callbacksList.length})
              </h3>
              {callbacksList.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 text-center">
                  Новых запросов на обратный звонок пока нет.
                </p>
              ) : (
                callbacksList.map((cb) => (
                  <div key={cb.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-label text-zinc-400">
                        {new Date(cb.createdAt).toLocaleString('ru-RU')}
                      </span>
                      <p className="text-xs font-extrabold uppercase mt-1">
                        {cb.name} — <span className="text-[#7A93C4]">{cb.phone}</span>
                      </p>
                      <p className="text-xs text-zinc-600 mt-1">{cb.message}</p>
                    </div>
                    <a
                      href={`tel:${cb.phone}`}
                      className="bg-zinc-900 hover:bg-[#8CA4D0] text-white text-[11px] font-bold px-4 py-2 rounded-full transition"
                    >
                      Позвонить ↗
                    </a>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};