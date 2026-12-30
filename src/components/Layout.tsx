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
      <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center border-[1.5px] border-ink bg-vermilion font-serif-tc text-xl font-black text-white shadow-[2px_2px_0_#2b2117]">糊</span>
            <span className="font-serif-tc hidden whitespace-nowrap text-lg font-black tracking-wide sm:inline">糊紙小宇宙</span>
          </Link>
          <nav className="flex items-center gap-1 sm:gap-2" aria-label="主選單">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="whitespace-nowrap px-2 py-2 text-sm font-medium text-ink-soft transition hover:text-vermilion sm:px-3">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t-[1.5px] border-ink bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row">
          <span className="opacity-80">糊紙小宇宙｜糊紙藝術介紹與美勞教學。影片版權屬各頻道所有。</span>
          <MadeWithKuse className="!opacity-80" />
        </div>
      </footer>
    </div>
  );
}
