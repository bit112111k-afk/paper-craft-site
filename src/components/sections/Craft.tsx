import { useEffect, useState } from 'react';
import { pasteRecipe, projects, safety } from '../../data/craft';
import { YouTubeEmbed } from '../YouTubeEmbed';

const colorBg = { vermilion: 'bg-vermilion text-white', indigo: 'bg-indigo text-white', mustard: 'bg-mustard', jade: 'bg-jade text-white' } as const;

export function Craft() {
  const [id, setId] = useState(projects[0].id);
  useEffect(() => {
    const onSelect = (e: Event) => {
      const next = (e as CustomEvent<string>).detail;
      if (projects.some((x) => x.id === next)) setId(next);
    };
    window.addEventListener('select-project', onSelect);
    return () => window.removeEventListener('select-project', onSelect);
  }, []);
  const p = projects.find((x) => x.id === id) ?? projects[0];
  return (
    <section id="craft" className="border-t-[1.5px] border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <p className="font-bold tracking-widest text-vermilion">04 ／ 動手做</p>
        <h2 className="font-serif-tc mt-3 text-4xl font-black leading-tight sm:text-5xl">美勞小作品教學：四件紙糊練習</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">從簡單到進階，把前面學到的「骨架、糊紙、上色」做一遍。先看下面的漿糊與安全說明，再挑一個開始吧。</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="paper-card p-6">
            <h3 className="font-serif-tc text-xl font-black">① {pasteRecipe.title}</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-soft">
              {pasteRecipe.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <div className="paper-card bg-[#fff1d6] p-6">
            <h3 className="font-serif-tc text-xl font-black">② 安全小提醒</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-soft">
              {safety.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-3" role="tablist" aria-label="選擇作品">
          {projects.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={'cursor-pointer border-[1.5px] border-ink px-5 py-3 text-left font-bold transition ' + (x.id === id ? 'bg-ink text-paper shadow-[4px_4px_0_#d6402b]' : 'bg-paper shadow-[3px_3px_0_#2b2117] hover:-translate-y-0.5')}
            >
              <span className="text-xs opacity-70">作品 {i + 1}</span>
              <span className="block font-serif-tc text-lg">{x.name}</span>
            </button>
          ))}
        </div>

        <article key={p.id} className="paper-card mt-6 overflow-hidden" role="tabpanel">
          <header className={'px-7 py-8 ' + colorBg[p.color]}>
            <h3 className="font-serif-tc text-3xl font-black sm:text-4xl">{p.name}</h3>
            <p className="mt-2 max-w-2xl opacity-95">{p.hook}</p>
            <dl className="mt-5 flex flex-wrap gap-2 text-sm">
              {[['難度', p.level], ['適合', p.age], ['時間', p.time]].map(([k, v]) => (
                <div key={k} className="border-[1.5px] border-current/70 bg-white/15 px-3 py-1.5"><dt className="inline font-bold">{k}：</dt><dd className="inline">{v}</dd></div>
              ))}
            </dl>
          </header>

          <div className="grid gap-10 p-7 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h4 className="font-serif-tc text-xl font-black">準備材料</h4>
              <ul className="mt-3 space-y-2">
                {p.materials.map((m) => (
                  <li key={m} className="flex gap-2 text-ink-soft"><span className="mt-2 h-2 w-2 shrink-0 bg-vermilion" aria-hidden="true" />{m}</li>
                ))}
              </ul>
              <h4 className="font-serif-tc mt-8 text-xl font-black">小撇步</h4>
              <ul className="mt-3 space-y-2 border-l-[3px] border-mustard pl-4 text-sm text-ink-soft">
                {p.tips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-serif-tc text-xl font-black">步驟</h4>
              <ol className="mt-4 space-y-5">
                {p.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center border-[1.5px] border-ink bg-mustard font-serif-tc text-lg font-black">{i + 1}</span>
                    <div>
                      <h5 className="font-bold">{s.title}</h5>
                      <p className="text-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="border-t-[1.5px] border-ink bg-paper p-7">
            <div className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
              <div>
                <h4 className="font-serif-tc text-xl font-black">延伸觀看</h4>
                <p className="mt-2 text-ink-soft">{p.videoNote}</p>
              </div>
              <YouTubeEmbed id={p.videoId} title={p.name + ' 延伸觀看影片'} className="border-[1.5px] border-ink" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
