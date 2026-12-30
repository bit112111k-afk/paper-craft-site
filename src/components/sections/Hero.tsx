import { PaperHouse } from '../PaperHouse';

const stats = [
  ['120+', '年', '新興糊紙店的家族歷史'],
  ['4', '代', '張徐展與姊姊張宛瑩'],
  ['59', '屆', '金馬獎最佳動畫短片'],
] as const;

const stages = [
  { n: '01', t: '紮骨架', s: 1 as const },
  { n: '02', t: '糊底紙', s: 2 as const },
  { n: '03', t: '彩繪完成', s: 3 as const },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8 pt-16 sm:pt-24">
      <p className="eyebrow">糊紙藝術　×　張徐展　×　美勞教學</p>
      <h1 className="font-display mt-6 max-w-4xl text-5xl sm:text-7xl md:text-8xl">
        一張紙，
        <br />
        糊出<span className="text-vermilion">一個世界</span>。
      </h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
        <p className="max-w-xl text-lg text-ink-soft">
          臺灣的糊紙工藝，用竹子搭骨架、用紙與漿糊塑形。藝術家張徐展出身百年糊紙老店，把家傳手藝變成動畫與當代藝術。跟著他認識糊紙，再親手做出你的第一件作品。
        </p>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <a href="#artist" className="btn btn-primary">認識張徐展</a>
          <a href="#craft" className="btn btn-ghost">開始動手做</a>
        </div>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3" aria-label="紙糊小屋的三個製作階段">
        {stages.map((x) => (
          <figure key={x.n} className="bg-white p-6 sm:p-8">
            <PaperHouse stage={x.s} className="mx-auto w-full max-w-[220px]" />
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="num">{x.n}</span>
              <span className="font-bold tracking-tight">{x.t}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
        {stats.map(([k, u, v]) => (
          <div key={v}>
            <dt className="font-display text-5xl">
              {k}
              <span className="ml-1 text-2xl font-bold text-ink-soft">{u}</span>
            </dt>
            <dd className="mt-1 text-sm text-ink-soft">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
