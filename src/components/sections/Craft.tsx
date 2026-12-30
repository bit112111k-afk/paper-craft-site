import { useEffect, useState } from 'react';
import { pasteRecipe, projects, safety } from '../../data/craft';
import { YouTubeEmbed } from '../YouTubeEmbed';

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
    <section id="craft" className="border-t border-line bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">04 — 動手做</p>
        <h2 className="h2 mt-4">美勞小作品教學：四件紙糊練習。</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">從簡單到進階，把前面學到的「骨架、糊紙、上色」做一遍。先看漿糊與安全說明，再挑一個開始。</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="card p-7">
            <span className="num">準備 01</span>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{pasteRecipe.title}</h3>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink-soft marker:text-ink-soft/60">
              {pasteRecipe.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <div className="card p-7">
            <span className="num">準備 02</span>
            <h3 className="mt-2 text-xl font-bold tracking-tight">安全小提醒</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {safety.map((s) => (
                <li key={s} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-2" role="tablist" aria-label="選擇作品">
          {projects.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)} className="chip">
              <span className="mr-1.5 opacity-60">0{i + 1}</span>{x.name}
            </button>
          ))}
        </div>

        <article key={p.id} className="card mt-6 overflow-hidden" role="tabpanel">
          <header className="border-b border-line p-8 sm:p-10">
            <h3 className="font-display text-4xl sm:text-5xl">{p.name}</h3>
            <p className="mt-3 max-w-2xl text-lg text-ink-soft">{p.hook}</p>
            <dl className="mt-6 flex flex-wrap gap-2 text-sm">
              {[['難度', p.level], ['適合', p.age], ['時間', p.time]].map(([k, v]) => (
                <div key={k} className="rounded-full border border-line-strong px-4 py-1.5"><dt className="inline font-semibold">{k}　</dt><dd className="inline text-ink-soft">{v}</dd></div>
              ))}
            </dl>
          </header>

          <div className="grid gap-12 p-8 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h4 className="text-lg font-bold tracking-tight">準備材料</h4>
              <ul className="mt-4 space-y-2">
                {p.materials.map((m) => (
                  <li key={m} className="flex gap-3 text-ink-soft"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink" aria-hidden="true" />{m}</li>
                ))}
              </ul>
              <h4 className="mt-10 text-lg font-bold tracking-tight">小撇步</h4>
              <ul className="mt-4 space-y-2 border-l-2 border-vermilion pl-4 text-sm text-ink-soft">
                {p.tips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold tracking-tight">步驟</h4>
              <ol className="mt-4 border-t border-ink">
                {p.steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-5">
                    <span className="num pt-1">0{i + 1}</span>
                    <div>
                      <h5 className="font-bold">{s.title}</h5>
                      <p className="mt-1 text-ink-soft">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="border-t border-line bg-paper p-8 sm:p-10">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
              <div>
                <h4 className="text-lg font-bold tracking-tight">延伸觀看</h4>
                <p className="mt-2 text-ink-soft">{p.videoNote}</p>
              </div>
              <YouTubeEmbed id={p.videoId} title={p.name + ' 延伸觀看影片'} className="rounded-2xl" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
