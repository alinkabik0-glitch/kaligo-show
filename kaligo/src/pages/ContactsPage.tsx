import React, { useState } from 'react';

export const ContactsPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:3000/api/callbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          message: message.trim() || 'Запрос обратного звонка со страницы контактов',
        }),
      });
      if (!res.ok) throw new Error('Ошибка сервера');
      setSent(true);
      setName('');
      setPhone('');
      setMessage('');
    } catch {
      alert('Ошибка отправки. Проверьте, запущен ли бэкенд-сервер.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full px-6 md:px-12 lg:px-16 pt-10 pb-12">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-6">
        <span className="font-mono-label text-zinc-500">CONTACTS &amp; LOCATION // 2026</span>
        <span className="font-mono-label text-zinc-500">KAZAN • TATARSTAN</span>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
        <h1 className="font-editorial text-5xl md:text-6xl uppercase">КОНТАКТЫ</h1>
        <span className="font-editorial italic text-4xl md:text-5xl text-[#8CA4D0]">
          &amp; Репетиционная база
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-white/95 backdrop-blur-xs border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div>
              <span className="font-mono-label text-zinc-400 block mb-1">АДРЕС БАЗЫ</span>
              <p className="text-base font-extrabold text-zinc-900">
                г. Казань, ул. Пушкина, д. 46 (3 этаж)
              </p>
              <p className="font-editorial italic text-sm text-zinc-500 mt-1">
                Просмотр костюмов и встреча с художественным руководителем по предварительной записи.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
              <div>
                <span className="font-mono-label text-zinc-400 block mb-1">ТЕЛЕФОН / WHATSAPP</span>
                <a href="tel:+79229189433" className="text-sm font-extrabold text-[#7A93C4] hover:underline">
                  +7 (922) 918-94-33
                </a>
              </div>
              <div>
                <span className="font-mono-label text-zinc-400 block mb-1">TELEGRAM / ПОЧТА</span>
                <p className="text-sm font-bold text-zinc-900">@kaligo_show_kzn</p>
                <p className="text-xs text-zinc-500">booking@kaligo-show.ru</p>
              </div>
            </div>
          </div>

          {/* Форма обратной связи */}
          <form onSubmit={handleSubmit} className="pt-6 border-t border-zinc-200 space-y-3">
            <span className="font-mono-label text-zinc-800 block">ЗАКАЗАТЬ ОБРАТНЫЙ ЗВОНОК</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ваше имя или агентство"
              className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-[#8CA4D0]"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className="w-full bg-zinc-100 border border-zinc-200 rounded-full px-5 py-3 text-xs focus:outline-none focus:border-[#8CA4D0]"
            />
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Дата мероприятия или вопрос (необязательно)"
              className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-2.5 text-xs focus:outline-none focus:border-[#8CA4D0]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-zinc-900 hover:bg-[#8CA4D0] disabled:bg-zinc-400 text-white text-xs font-bold py-3.5 rounded-full transition cursor-pointer"
            >
              {submitting ? 'Отправка...' : 'Отправить запрос ↗'}
            </button>
            {sent && (
              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 py-2 px-4 rounded-xl text-center">
                Спасибо! Запрос сохранён, администратор свяжется с вами в течение 15 минут.
              </p>
            )}
          </form>
        </div>

        <div className="lg:col-span-7 bg-[#E2DCD5] border border-zinc-900 rounded-2xl p-3 min-h-[440px] flex flex-col">
          <div className="w-full h-full rounded-xl overflow-hidden flex-1 relative">
            <iframe
              title="Яндекс Карта — Шоу-балет Калиго Казань"
              src="https://yandex.ru/map-widget/v1/?ll=49.122141%2C55.792139&z=15&pt=49.122141,55.792139,pm2blm"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '420px' }}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
};