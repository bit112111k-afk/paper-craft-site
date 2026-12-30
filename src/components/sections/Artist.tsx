import { timeline, works } from '../../data/knowledge';
import { YouTubeEmbed } from '../YouTubeEmbed';
import { BatArt } from '../BatArt';

function goCraft(id: string) {
  window.dispatchEvent(new CustomEvent('select-project', { detail: id }));
}

export function Artist() {
  return (
    <section id="artist" className="border-y-[1.5px] border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <p className="font-bold tracking-widest text-vermilion">02 ／ 核心人物</p>
        <h2 className="font-serif-tc mt-3 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">張徐展：把家傳糊紙，變成會動的藝術</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5 text-lg text-ink-soft">
            <p>
              張徐展 1988 年出生，是新北市新莊「新興糊紙店」的第四代傳人。這間老店傳承了一百二十餘年，從小他就跟著姊姊幫家裡做簡單的圍籬、樹木與小花，
              「別人掃地拖地，我們做紙」。
            </p>
            <p>
              長大後他沒有直接接班，而是走上動畫創作。直到家裡的糊紙店因生意清淡一度面臨關門，他才回頭凝視那些吊在天花板上的紙人，
              以報紙、鋁線與漿糊做偶，拍成逐格動畫。紙紮不再只和喪葬相連，也成為一種黑色幽默又溫柔的影像語言。
            </p>
            <p>
              他也和姊姊張宛瑩、插畫家詹昱筑組成「新興糊紙文化」，帶大家用紙燈籠、紙馬與小紙人認識這門手藝。
            </p>
            <blockquote className="paper-card relative mt-8 -rotate-1 p-6 font-serif-tc text-xl font-bold leading-relaxed text-ink">
              <span className="absolute -top-5 left-4 font-serif-tc text-6xl text-vermilion" aria-hidden="true">“</span>
              紙紮偶本身是悲傷的，但用動畫來講殘酷的事情，再加上逗趣的音樂，卻會變得荒謬可愛。
              <footer className="mt-3 text-sm font-normal text-ink-soft">—— 張徐展，引自非池中藝術網</footer>
            </blockquote>
          </div>

          <ol className="space-y-0 border-l-[1.5px] border-ink pl-6" aria-label="張徐展年表">
            {timeline.map((t) => (
              <li key={t.year + t.text.slice(0, 4)} className="relative pb-6 last:pb-0">
                <span className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full border-[1.5px] border-ink bg-mustard" />
                <p className="font-serif-tc text-xl font-black text-vermilion">{t.year}</p>
                <p className="text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="font-serif-tc mt-20 text-2xl font-black">代表作品</h3>
        <p className="mt-2 text-sm text-ink-soft">點縮圖即可在卡片內播放影片；每件作品都附一個「你也來試試」的教學連結。</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {works.map((w) => (
            <li key={w.title} className="paper-card flex flex-col overflow-hidden">
              {w.video ? (
                <YouTubeEmbed id={w.video.id} title={w.title + '：' + w.video.label} />
              ) : (
                <div className="relative aspect-video w-full overflow-hidden bg-pink">
                  <BatArt className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 right-2 bg-paper/90 px-2 py-0.5 text-[11px] font-bold">自繪示意圖</span>
                </div>
              )}
              <div className={'px-4 py-4 ' + w.color}>
                <h4 className="font-serif-tc text-2xl font-black">{w.title}</h4>
                <p className="mt-0.5 text-xs opacity-90">{w.tag}</p>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-sm text-ink-soft">{w.text}</p>
                {w.video ? (
                  <p className="mt-3 text-xs text-ink-soft">影片：{w.video.label}（{w.video.channel}）</p>
                ) : (
                  <p className="mt-3 text-xs text-ink-soft">此作品暫無可嵌入的公開影片，圖為依文字描述繪製的示意。</p>
                )}
                <div className="mt-auto pt-4">
                  <div className="border-[1.5px] border-dashed border-ink bg-paper p-3">
                    <p className="text-xs font-bold text-vermilion">你也來試試</p>
                    <p className="mt-1 text-sm">{w.tryProject.text}</p>
                    <a
                      href="#craft"
                      onClick={() => goCraft(w.tryProject.id)}
                      className="mt-2 inline-block border-b-2 border-ink text-sm font-bold transition hover:text-vermilion"
                    >
                      看教學步驟 →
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
