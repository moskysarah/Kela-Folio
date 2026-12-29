import { LayoutDashboard, LogOut, Menu, Moon, Settings, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { cx } from '../lib/utils';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui';
import { api } from '../lib/api';
import { Logo } from './icons';

export function Preferences() {
  const { L, lang, setLang, theme, toggleTheme } = useLang();
  return (
    <div className="flex items-center gap-2">
      <div
        role="group"
        aria-label={L('Langue', 'Language')}
        className="flex rounded-full border border-current/25 p-0.5 text-xs font-bold"
      >
        {['fr', 'en'].map((e) => (
          <button
            key={e}
            type="button"
            lang={e}
            aria-pressed={lang === e}
            aria-label={e === 'fr' ? 'Français' : 'English'}
            onClick={() => setLang(e)}
            className={cx('h-9 w-9 rounded-full uppercase', lang === e && 'bg-white text-[#320e94] shadow')}
          >
            {e}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          theme === 'dark'
            ? L('Passer au thème clair', 'Switch to light mode')
            : L('Passer au thème sombre', 'Switch to dark mode')
        }
        className="grid size-10 place-items-center rounded-full border border-current/25"
      >
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </div>
  );
}

export function Header() {
  const { L } = useLang();
  const { site } = useContent();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 30);
    handle();
    window.addEventListener('scroll', handle, {
      passive: true,
    });
    return () => window.removeEventListener('scroll', handle);
  }, []);
  const links = [
    ['/', L('Accueil', 'Home')],
    ['/about', L('À propos', 'About Me')],
    ['/courses', L('Formations', 'Courses')],
    ['/profile', L('Mon profil', 'My Profile')],
    ['/blog', 'Blog'],
    ['/contact', 'Contact'],
  ];
  const accountActions = user ? (
    <>
      {user.role === 'admin' ? (
        <Button to="/admin" small>
          <Settings size={16} />
          Administration
        </Button>
      ) : (
        <Button to="/dashboard" small>
          <LayoutDashboard size={16} />
          {L('Mon espace', 'My space')}
        </Button>
      )}
      <button
        type="button"
        onClick={async () => {
          await api.signOut();
          navigate('/');
        }}
        aria-label={L('Se déconnecter', 'Log out')}
        title={L('Se déconnecter', 'Log out')}
        className="grid size-10 place-items-center rounded-full border border-current/25"
      >
        <LogOut size={16} />
      </button>
    </>
  ) : (
    <>
      <Button to="/login" variant="outline" small className="!border-current/40">
        {L('Connexion', 'Login')}
      </Button>
      <Button to="/signup" small>
        {L('S’inscrire', 'Sign Up')}
      </Button>
    </>
  );
  return (
    <header
      className={cx(
        'sticky top-0 z-40 transition-colors duration-300',
        (scrolled || open) && 'bg-bg/90 backdrop-blur-lg',
      )}
    >
      <div className="wrap flex h-[76px] items-center gap-5">
        <Link
          to="/"
          className="mr-auto flex items-center gap-2.5 whitespace-nowrap font-display text-xl font-bold"
        >
          <Logo />
          {site.brand}
        </Link>
        <nav
          aria-label={L('Navigation principale', 'Main navigation')}
          className="hidden items-center gap-5 xl:flex"
        >
          {links.map(([e, t]) => (
            <NavLink
              key={e}
              to={e}
              end={e === '/'}
              className={({ isActive }) =>
                cx(
                  'whitespace-nowrap py-2 font-display text-[.92rem] font-medium transition hover:text-accent',
                  isActive && 'text-accent',
                )
              }
            >
              {t}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Preferences />
          {accountActions}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={L('Menu', 'Menu')}
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center xl:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div id="menu" className="wrap max-h-[calc(100dvh-76px)] overflow-y-auto pb-7 xl:hidden">
          <nav aria-label={L('Navigation mobile', 'Mobile navigation')} className="grid">
            {links.map(([e, t]) => (
              <NavLink
                key={e}
                to={e}
                end={e === '/'}
                className={({ isActive }) =>
                  cx('border-b border-line py-3.5 font-display text-lg', isActive && 'text-accent')
                }
              >
                {t}
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 flex flex-wrap items-center gap-3 md:hidden">
            <Preferences />
            <div className="flex gap-2">{accountActions}</div>
          </div>
        </div>
      )}
    </header>
  );
}
