import { timeline, works } from '../../data/knowledge';
import { YouTubeEmbed } from '../YouTubeEmbed';

function goCraft(id: string) {
  window.dispatchEvent(new CustomEvent('select-project', { detail: id }));
}

export function Artist() {
  return (
    <section id="artist" className="border-t border-line bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">02 — 核心人物</p>
        <h2 className="h2 mt-4 max-w-5xl">張徐展：把家傳糊紙，變成會動的藝術。</h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="space-y-5 text-lg text-ink-soft">
            <p>
              張徐展 1988 年出生，是新北市新莊「新興糊紙店」的第四代傳人。這間老店傳承了一百二十餘年，從小他就跟著姊姊幫家裡做簡單的圍籬、樹木與小花，
              「別人掃地拖地，我們做紙」。
            </p>
            <p>
              長大後他沒有直接接班，而是走上動畫創作。直到家裡的糊紙店因生意清淡一度面臨關門，他才回頭凝視那些吊在天花板上的紙人，
              以報紙、鋁線與漿糊做偶，拍成逐格動畫。紙紮不再只和喪葬相連，也成為一種黑色幽默又溫柔的影像語言。
            </p>
            <p>他也和姊姊張宛瑩、插畫家詹昱筑組成「新興糊紙文化」，帶大家用紙燈籠、紙馬與小紙人認識這門手藝。</p>
            <blockquote className="mt-10 border-l-2 border-vermilion pl-6">
              <p className="text-2xl font-bold leading-snug tracking-tight text-ink">
                紙紮偶本身是悲傷的，但用動畫來講殘酷的事情，再加上逗趣的音樂，卻會變得荒謬可愛。
              </p>
              <footer className="mt-3 text-sm">張徐展，引自非池中藝術網</footer>
            </blockquote>
          </div>

          <ol className="border-t border-ink" aria-label="張徐展年表">
            {timeline.map((t) => (
              <li key={t.year + t.text.slice(0, 4)} className="grid grid-cols-[4.5rem_1fr] gap-3 border-b border-line-strong/60 py-4">
                <p className="num pt-1 !text-ink">{t.year}</p>
                <p className="text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="mt-24 text-2xl font-bold tracking-tight">代表作品</h3>
        <p className="mt-2 text-sm text-ink-soft">點縮圖即可在卡片內播放影片；每件作品都附一個「你也來試試」的教學連結。</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {works.map((w, i) => (
            <li key={w.title} className="card flex flex-col overflow-hidden">
              <YouTubeEmbed id={w.video.id} title={w.title + '：' + w.video.label} />
              <div className="flex flex-1 flex-col p-6">
                <span className="num">0{i + 1} · {w.tag}</span>
                <h4 className="mt-2 text-2xl font-bold tracking-tight">{w.title}</h4>
                <p className="mt-3 text-sm text-ink-soft">{w.text}</p>
                <p className="mt-3 text-xs text-ink-soft/80">影片：{w.video.label}（{w.video.channel}）</p>
                <div className="mt-auto pt-6">
                  <div className="rounded-xl bg-paper-deep p-4">
                    <p className="text-xs font-semibold text-vermilion">你也來試試</p>
                    <p className="mt-1 text-sm">{w.tryProject.text}</p>
                    <a href="#craft" onClick={() => goCraft(w.tryProject.id)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold transition hover:text-vermilion">
                      看教學步驟 <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
