import { useState } from 'react';
import { featured, videos } from '../../data/videos';
import { YouTubeEmbed } from '../YouTubeEmbed';

const tags = ['全部', '張徐展', '糊紙工藝', '動手做'] as const;

export function Videos() {
  const [tag, setTag] = useState<(typeof tags)[number]>('全部');
  const list = videos.filter((v) => tag === '全部' || v.tag === tag);
  return (
    <section id="videos" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24">
      <p className="eyebrow">03 — 影片牆</p>
      <h2 className="h2 mt-4">看一看，比讀一百字更有感。</h2>
      <p className="mt-4 max-w-2xl text-ink-soft">精選 YouTube 上的訪談、紀錄片與紙糊創作示範。點擊縮圖即可在本頁播放。</p>

      <div className="card mt-12 grid overflow-hidden lg:grid-cols-[1.6fr_1fr]">
        <YouTubeEmbed id={featured.id} title={featured.title} />
        <div className="flex flex-col justify-center p-8">
          <span className="num !text-vermilion">本週精選</span>
          <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight">{featured.title}</h3>
          <p className="mt-3 text-sm text-ink-soft">{featured.note}</p>
          <a className="mt-6 text-sm font-semibold transition hover:text-vermilion" href={'https://www.youtube.com/watch?v=' + featured.id} target="_blank" rel="noopener noreferrer">
            {featured.channel} · 在 YouTube 觀看 ↗
          </a>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-2" role="tablist" aria-label="影片分類">
        {tags.map((t) => (
          <button key={t} role="tab" aria-selected={tag === t} onClick={() => setTag(t)} className="chip">
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => (
          <li key={v.id} className="card flex flex-col overflow-hidden">
            <YouTubeEmbed id={v.id} title={v.title} />
            <div className="flex flex-1 flex-col p-5">
              <span className="num !text-vermilion">{v.tag}</span>
              <h3 className="mt-2 font-bold leading-snug tracking-tight">{v.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{v.note}</p>
              <p className="mt-4 text-xs text-ink-soft/80">頻道：{v.channel}</p>
            </div>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
