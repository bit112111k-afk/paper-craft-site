import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="font-display text-9xl text-vermilion">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">這張紙好像被風吹走了</h1>
      <p className="mt-3 text-ink-soft">找不到你要的頁面。</p>
      <Link to="/" className="btn btn-primary mt-8">回到首頁</Link>
    </section>
  );
}
