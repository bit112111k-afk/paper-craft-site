import { sources } from '../../data/knowledge';

export function Sources() {
  return (
    <section id="sources" className="px-5 pb-24">
      <div className="mx-auto max-w-6xl">
      <div className="grid gap-12 rounded-[2rem] bg-ink p-8 text-paper sm:p-14 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="h2">把你的作品，也變成一個故事。</h2>
          <p className="mt-5 text-paper/70">
            張徐展說，每個故事都該有個喜劇收場。做完作品後，試著幫它取名字、編一小段故事，再跟家人朋友分享吧。
          </p>
          <a href="#craft" className="btn mt-8 bg-paper text-ink hover:bg-vermilion hover:text-white">回到教學，再做一件</a>
        </div>
        <div>
          <h3 className="num !text-paper/60">資料來源與延伸閱讀</h3>
          <ul className="mt-4 divide-y divide-paper/10 text-sm">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-3 text-paper/85 transition hover:text-white">
                  <span>{s.label}</span><span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </section>
  );
}
