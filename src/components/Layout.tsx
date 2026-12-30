import { Link, Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { MadeWithKuse } from './MadeWithKuse';

const nav = [
  { label: '認識糊紙', href: '#about' },
  { label: '張徐展', href: '#artist' },
  { label: '影片', href: '#videos' },
  { label: '動手做', href: '#craft' },
  { label: '小遊戲', href: '#game' },
];

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2 text-[15px] font-bold tracking-tight">
            <span className="h-2.5 w-2.5 rounded-full bg-vermilion" aria-hidden="true" />
            <span className="hidden whitespace-nowrap sm:inline">糊紙小宇宙</span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-3" aria-label="主選單">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="whitespace-nowrap px-2 py-2 text-sm text-ink-soft transition hover:text-ink sm:px-3">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-ink-soft sm:flex-row">
          <span>糊紙小宇宙　糊紙藝術介紹與美勞教學。影片版權屬各頻道所有。</span>
          <MadeWithKuse />
        </div>
      </footer>
    </div>
  );
}
