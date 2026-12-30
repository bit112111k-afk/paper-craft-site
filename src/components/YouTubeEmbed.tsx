import { useState } from 'react';

type Props = { id: string; title: string; className?: string };

/* 先顯示縮圖，點擊後才載入 YouTube 播放器（較快、也較省流量） */
export function YouTubeEmbed({ id, title, className = '' }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={'relative aspect-video w-full overflow-hidden bg-ink ' + className}>
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0'}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full cursor-pointer" aria-label={'播放影片：' + title}>
          <img src={'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} className="h-full w-full object-cover opacity-90 transition group-hover:scale-105 group-hover:opacity-100" />
          <span className="absolute inset-0 grid place-items-center bg-ink/20 transition group-hover:bg-ink/5">
            <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-vermilion text-white shadow-[3px_3px_0_#2b2117] transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
