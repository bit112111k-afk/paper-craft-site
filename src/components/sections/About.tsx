import { craftSteps, nineSkills, paperKinds } from '../../data/knowledge';

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div>
          <p className="font-bold tracking-widest text-vermilion">01 ／ 認識糊紙</p>
          <h2 className="font-serif-tc mt-3 text-4xl font-black leading-tight sm:text-5xl">
            竹是骨，紙是皮，<br />漿糊是黏合的手
          </h2>
          <p className="mt-6 text-ink-soft">
            糊紙（又稱紙紮、紮紙）是以竹篾做骨架、外面糊上各式紙張的立體工藝，把紮製、貼糊、剪紙、塑形與彩繪融為一體。
            技藝可追溯到漢唐，傳入臺灣也有兩三百年。
          </p>
          <p className="mt-4 text-ink-soft">
            糊紙在臺灣廣泛用於生命禮俗、歲時祭儀與酬神醮典，因為常見於喪葬儀式而被蒙上一層禁忌色彩，作品又多半在儀式後燒化，難以被當成藝術保存，這門手藝才越來越少人知道。
          </p>
          <div className="mt-8">
            <p className="text-sm font-bold">行內的九字訣</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="糊紙九字訣">
              {nineSkills.map((c, i) => (
                <li key={c} className={'grid h-11 w-11 place-items-center border-[1.5px] border-ink font-serif-tc text-xl font-black shadow-[2px_2px_0_#2b2117] ' + ['bg-mustard', 'bg-pink', 'bg-paper'][i % 3]}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className="relative space-y-4 border-l-[1.5px] border-dashed border-ink pl-8">
          {craftSteps.map((s) => (
            <li key={s.n} className="relative">
              <span className="absolute -left-[3.05rem] top-1 grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-ink bg-vermilion text-sm font-bold text-white">{s.n}</span>
              <div className="paper-card-soft p-5">
                <h3 className="font-serif-tc text-xl font-black">{s.name}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20">
        <h3 className="font-serif-tc text-2xl font-black">糊紙用在哪裡？五大類別</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {paperKinds.map((k, i) => (
            <li key={k.name} className="paper-card p-5" style={{ transform: 'rotate(' + [-1.2, 0.8, -0.6, 1.1, -0.9][i] + 'deg)' }}>
              <h4 className="font-serif-tc text-xl font-black text-vermilion">{k.name}</h4>
              <p className="mt-2 text-sm text-ink-soft">{k.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
