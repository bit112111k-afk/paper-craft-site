import { sources } from '../../data/knowledge';

export function Sources() {
  return (
    <section id="sources" className="mx-auto max-w-6xl px-5 py-20">
      <div className="paper-card grid gap-8 bg-indigo p-8 text-paper md:grid-cols-[1fr_1.2fr] md:p-12">
        <div>
          <h2 className="font-serif-tc text-3xl font-black sm:text-4xl">把你的作品，也變成一個故事</h2>
          <p className="mt-4 opacity-85">
            張徐展說，每個故事都該有個喜劇收場。做完作品後，試著幫它取名字、編一小段故事，再跟家人朋友分享吧。
          </p>
          <a href="#craft" className="mt-6 inline-block border-[1.5px] border-ink bg-mustard px-6 py-3 font-bold text-ink shadow-[4px_4px_0_#2b2117] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2b2117]">
            回到教學，再做一件
          </a>
        </div>
        <div>
          <h3 className="font-bold">資料來源與延伸閱讀</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-paper/40 underline-offset-4 transition hover:text-mustard">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
