import { useState } from 'react';
import { featured, videos } from '../../data/videos';
import { YouTubeEmbed } from '../YouTubeEmbed';

const tags = ['全部', '張徐展', '糊紙工藝', '動手做'] as const;

export function Videos() {
  const [tag, setTag] = useState<(typeof tags)[number]>('全部');
  const list = videos.filter((v) => tag === '全部' || v.tag === tag);
  return (
    <section id="videos" className="mx-auto max-w-6xl px-5 py-24">
      <p className="font-bold tracking-widest text-vermilion">03 ／ 影片牆</p>
      <h2 className="font-serif-tc mt-3 text-4xl font-black leading-tight sm:text-5xl">看一看，比讀一百字更有感</h2>
      <p className="mt-4 max-w-2xl text-ink-soft">精選 YouTube 上的訪談、紀錄片與紙糊創作示範。點擊縮圖即可在本頁播放。</p>

      <div className="paper-card mt-10 grid overflow-hidden lg:grid-cols-[1.5fr_1fr]">
        <YouTubeEmbed id={featured.id} title={featured.title} />
        <div className="flex flex-col justify-center bg-mustard p-7">
          <span className="w-fit border-[1.5px] border-ink bg-paper px-2.5 py-0.5 text-xs font-bold">本週精選</span>
          <h3 className="font-serif-tc mt-4 text-2xl font-black leading-snug">{featured.title}</h3>
          <p className="mt-3 text-sm">{featured.note}</p>
          <a className="mt-5 w-fit border-b-2 border-ink text-sm font-bold" href={'https://www.youtube.com/watch?v=' + featured.id} target="_blank" rel="noopener noreferrer">
            {featured.channel} · 在 YouTube 觀看 ↗
          </a>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="影片分類">
        {tags.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tag === t}
            onClick={() => setTag(t)}
            className={'cursor-pointer border-[1.5px] border-ink px-4 py-1.5 text-sm font-bold transition ' + (tag === t ? 'bg-ink text-paper' : 'bg-paper hover:bg-mustard/40')}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => (
          <li key={v.id} className="paper-card flex flex-col overflow-hidden">
            <YouTubeEmbed id={v.id} title={v.title} />
            <div className="flex flex-1 flex-col p-4">
              <span className="w-fit bg-paper-deep px-2 py-0.5 text-xs font-bold text-vermilion">{v.tag}</span>
              <h3 className="mt-2 font-bold leading-snug">{v.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{v.note}</p>
              <p className="mt-3 text-xs text-ink-soft">頻道：{v.channel}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
