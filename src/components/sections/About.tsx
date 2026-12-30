import { craftSteps, nineSkills, paperKinds } from '../../data/knowledge';

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <div>
          <p className="eyebrow">01 — 認識糊紙</p>
          <h2 className="h2 mt-4">
            竹是骨，紙是皮，
            <br />
            漿糊是黏合的手。
          </h2>
          <p className="mt-6 text-ink-soft">
            糊紙（又稱紙紮、紮紙）是以竹篾做骨架、外面糊上各式紙張的立體工藝，把紮製、貼糊、剪紙、塑形與彩繪融為一體。技藝可追溯到漢唐，傳入臺灣也有兩三百年。
          </p>
          <p className="mt-4 text-ink-soft">
            糊紙在臺灣廣泛用於生命禮俗、歲時祭儀與酬神醮典，因為常見於喪葬儀式而被蒙上一層禁忌色彩，作品又多半在儀式後燒化，難以被當成藝術保存，這門手藝才越來越少人知道。
          </p>
          <div className="mt-8">
            <p className="num">行內的九字訣</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="糊紙九字訣">
              {nineSkills.map((c) => (
                <li key={c} className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-lg font-bold">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="border-t border-ink">
          {craftSteps.map((s) => (
            <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-line py-6">
              <span className="num pt-1.5">{s.n}</span>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-24">
        <h3 className="text-2xl font-bold tracking-tight">糊紙用在哪裡？五大類別</h3>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {paperKinds.map((k, i) => (
            <li key={k.name} className="bg-white p-6">
              <span className="num">0{i + 1}</span>
              <h4 className="mt-3 text-lg font-bold">{k.name}</h4>
              <p className="mt-2 text-sm text-ink-soft">{k.text}</p>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
