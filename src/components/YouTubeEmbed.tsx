import { useState } from 'react';

type Props = { id: string; title: string; className?: string };

/* 先顯示縮圖，點擊後才載入 YouTube 播放器（較快、也較省流量） */
export function YouTubeEmbed({ id, title, className = '' }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={'relative aspect-video w-full overflow-hidden bg-[#1c1c1a] ' + className}>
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
          <img src={'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/0">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ink transition group-hover:scale-110 group-hover:bg-vermilion group-hover:text-white">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
