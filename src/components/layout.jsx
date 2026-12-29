import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Suspense, useEffect } from 'react';
import { cx } from '../lib/utils';
import { useLang } from '../context/LangContext';
import { Button } from './ui';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { Assistant } from './Assistant';

export const Page = ({ children, className }) => (
  <div className={cx('relative -mt-[76px] pt-[76px]', className)}>
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[var(--head)] to-transparent"
    />
    <div className="wrap relative py-12 lg:py-16">{children}</div>
  </div>
);

export const Loader = () => {
  const { L } = useLang();
  return (
    <div role="status" className="grid min-h-[60vh] place-items-center">
      <span className="size-10 animate-spin rounded-full border-2 border-line border-t-accent" />
      <span className="sr-only">{L('Chargement', 'Loading')}</span>
    </div>
  );
};

export const LoadError = ({ retry }) => {
  const { L } = useLang();
  return (
    <div className="grid min-h-dvh place-content-center gap-5 p-6 text-center">
      <p>
        {L(
          'Le site ne parvient pas à charger ses contenus. Vérifiez votre connexion.',
          'The site could not load its content. Check your connection.',
        )}
      </p>
      <Button onClick={retry} className="justify-self-center">
        {L('Réessayer', 'Try again')}
      </Button>
    </div>
  );
};

export function RequireAuth({ admin }) {
  const { user, ready } = useAuth();
  const location = useLocation();
  return ready ? (
    user ? (
      admin && user.role !== 'admin' ? (
        <Navigate to="/dashboard" replace />
      ) : (
        <Outlet />
      )
    ) : (
      <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />
    )
  ) : (
    <Loader />
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const { L } = useLang();
  const { site } = useContent();
  useEffect(() => {
    window.scrollTo(0, 0);
    const t = document.querySelector('main h1')?.textContent?.replace(/\u00ad/g, '');
    document.title = pathname === '/' || !t ? site.brand : `${t} | ${site.brand}`;
  }, [pathname, site.brand]);
  return (
    <>
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="btn btn-primary fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0"
      >
        {L('Aller au contenu', 'Skip to content')}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[70vh] outline-none">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
