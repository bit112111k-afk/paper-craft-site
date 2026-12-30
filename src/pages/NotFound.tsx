import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-28 text-center">
      <p className="font-serif-tc text-8xl font-black text-vermilion">404</p>
      <h1 className="font-serif-tc mt-4 text-3xl font-black">這張紙好像被風吹走了</h1>
      <p className="mt-3 text-ink-soft">找不到你要的頁面。</p>
      <Link to="/" className="mt-8 inline-block border-[1.5px] border-ink bg-vermilion px-7 py-3 font-bold text-white shadow-[4px_4px_0_#2b2117]">回到首頁</Link>
    </section>
  );
}
