import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import type { AuthUser } from '../../services/api';

export const Header: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => {
      const raw = localStorage.getItem('kaligo_user');
      setUser(raw ? JSON.parse(raw) : null);
    };
    syncUser();
    setMobileMenuOpen(false);
    window.addEventListener('kaligo-auth-change', syncUser);
    return () => window.removeEventListener('kaligo-auth-change', syncUser);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('kaligo_token');
    localStorage.removeItem('kaligo_user');
    setUser(null);
    setMobileMenuOpen(false);
    window.dispatchEvent(new Event('kaligo-auth-change'));
    navigate('/');
  };

  return (
    <header className="w-full pt-4 md:pt-6 px-4 sm:px-6 md:px-12 lg:px-16 relative z-30">
      <div className="h-14 md:h-16 bg-white/95 backdrop-blur-md border border-zinc-200 rounded-full px-4 sm:px-6 md:px-8 flex items-center justify-between shadow-xs">
        <Link to="/" className="flex items-center shrink-0">
          <svg width="24" height="24" viewBox="0 0 48 48" fill="none" className="mr-2 md:mr-3">
            <path d="M23 40C17 32 9 22 12 13C14 8 20 12 23 20C24 10 28 6 31 11C35 18 29 31 23 40Z" fill="#9BB5E8" fillOpacity="0.85"/>
            <path d="M23 40C29 34 38 28 41 21C43 17 37 15 29 22" fill="#B8CCF4" fillOpacity="0.75"/>
          </svg>
          <span className="font-bold tracking-[0.18em] md:tracking-[0.22em] text-xs md:text-sm text-zinc-900">
            KALIGO
          </span>
          <span className="font-editorial italic text-[#8CA4D0] text-base md:text-lg ml-2 md:ml-3.5 tracking-wide">
            show
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9 text-[13px] font-semibold text-zinc-800">
          <NavLink to="/shows" className={({ isActive }) => (isActive ? 'text-[#7A93C4]' : 'hover:text-[#7A93C4] transition')}>
            Шоу-программы
          </NavLink>
          <NavLink to="/welcome" className={({ isActive }) => (isActive ? 'text-[#7A93C4]' : 'hover:text-[#7A93C4] transition')}>
            Welcome-зона
          </NavLink>
          <NavLink to="/calculator" className={({ isActive }) => (isActive ? 'text-[#7A93C4]' : 'hover:text-[#7A93C4] transition')}>
            Калькулятор сметы
          </NavLink>
          <NavLink to="/contacts" className={({ isActive }) => (isActive ? 'text-[#7A93C4]' : 'hover:text-[#7A93C4] transition')}>
            Контакты
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <>
              <Link
                to="/profile"
                className="bg-[#8CA4D0] hover:bg-[#7891C0] transition text-white text-[11px] md:text-xs font-bold px-3.5 md:px-5 py-2 md:py-2.5 rounded-full whitespace-nowrap"
              >
                Кабинет ↗
              </Link>
              <button
                onClick={handleLogout}
                className="hidden sm:inline-block bg-zinc-100 hover:bg-red-50 hover:text-red-600 text-zinc-700 text-xs font-bold px-4 py-2.5 rounded-full transition cursor-pointer whitespace-nowrap"
              >
                Выйти
              </button>
            </>
          ) : (
            <Link
              to="/profile"
              className="bg-[#8CA4D0] hover:bg-[#7891C0] transition text-white text-[11px] md:text-xs font-bold px-5 md:px-7 py-2 md:py-2.5 rounded-full whitespace-nowrap"
            >
              Войти ↗
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Открыть меню"
            className="lg:hidden w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-900 font-bold text-sm cursor-pointer transition"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-white/95 backdrop-blur-md border border-zinc-200 rounded-3xl p-5 shadow-lg flex flex-col gap-3 text-sm font-bold text-zinc-800">
          <NavLink to="/shows" className="py-2 px-3 rounded-xl hover:bg-zinc-100">
            Шоу-программы
          </NavLink>
          <NavLink to="/welcome" className="py-2 px-3 rounded-xl hover:bg-zinc-100">
            Welcome-зона
          </NavLink>
          <NavLink to="/calculator" className="py-2 px-3 rounded-xl hover:bg-zinc-100">
            Калькулятор сметы
          </NavLink>
          <NavLink to="/contacts" className="py-2 px-3 rounded-xl hover:bg-zinc-100">
            Контакты
          </NavLink>
          {user && (
            <button
              onClick={handleLogout}
              className="mt-1 py-2.5 px-3 rounded-xl bg-red-50 text-red-600 text-left text-xs font-bold cursor-pointer"
            >
              Выйти из аккаунта ↗
            </button>
          )}
        </div>
      )}
    </header>
  );
};