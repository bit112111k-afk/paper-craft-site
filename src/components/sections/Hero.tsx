import { PaperHouse } from '../PaperHouse';

export function Hero() {
  const stats = [
    ['120+ 年', '新興糊紙店的家族歷史'],
    ['第 4 代', '張徐展與姊姊張宛瑩'],
    ['金馬獎', '第 59 屆最佳動畫短片'],
  ];
  return (
    <section className="relative overflow-hidden">
      <div className="kraft-dots absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
        <div>
          <p className="inline-block border-[1.5px] border-ink bg-mustard px-3 py-1 text-sm font-bold shadow-[3px_3px_0_#2b2117]">糊紙藝術 × 張徐展 × 美勞教學</p>
          <h1 className="font-serif-tc mt-6 text-5xl font-black leading-[1.15] tracking-tight sm:text-7xl">
            一張紙，<br />
            糊出<span className="relative inline-block text-vermilion">一個世界<span className="absolute -bottom-1 left-0 h-2 w-full bg-mustard/60 -z-10" /></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            臺灣的糊紙工藝，用竹子搭骨架、用紙與漿糊塑形。藝術家張徐展出身百年糊紙老店，把家傳手藝變成動畫與當代藝術。
            跟著他的腳步認識糊紙，再親手做出你的第一件紙糊小作品。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#artist" className="border-[1.5px] border-ink bg-vermilion px-7 py-3.5 font-bold text-white shadow-[4px_4px_0_#2b2117] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2b2117]">
              認識張徐展
            </a>
            <a href="#craft" className="border-[1.5px] border-ink bg-paper px-7 py-3.5 font-bold shadow-[4px_4px_0_#2b2117] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2b2117]">
              開始動手做
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md" aria-label="紙糊小屋的三個製作階段">
          <div className="sway paper-card relative z-10 -rotate-3 p-4 sm:ml-6 [--r:-3deg]">
            <PaperHouse stage={3} className="w-full" />
            <p className="mt-1 text-center font-serif-tc text-sm font-bold">完成　彩繪上色</p>
          </div>
          <div className="paper-card absolute -left-8 top-2 z-20 hidden w-32 rotate-6 p-2 sm:block">
            <PaperHouse stage={1} className="w-full" />
            <p className="text-center font-serif-tc text-xs font-bold">① 竹骨架</p>
          </div>
          <div className="paper-card absolute -bottom-8 -right-3 z-20 hidden w-36 -rotate-6 p-2 sm:block">
            <PaperHouse stage={2} className="w-full" />
            <p className="text-center font-serif-tc text-xs font-bold">② 糊底紙</p>
          </div>
        </div>
      </div>

      <div className="border-y-[1.5px] border-ink bg-indigo text-paper">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-paper/20 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map(([k, v]) => (
            <div key={k} className="px-4 py-5 text-center">
              <dt className="font-serif-tc text-3xl font-black text-mustard">{k}</dt>
              <dd className="mt-1 text-sm opacity-85">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
