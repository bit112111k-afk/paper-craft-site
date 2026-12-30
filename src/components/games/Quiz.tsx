import { useState } from 'react';

type Q = { q: string; options: string[]; answer: number; why: string };

const questions: Q[] = [
  { q: '糊紙的骨架，傳統上主要用什麼材料做？', options: ['塑膠管', '竹子（竹篾）', '鐵絲網', '木板'], answer: 1, why: '糊紙以竹篾做骨架，外面再糊上各式紙張；常用的竹材是麻竹。' },
  { q: '張徐展出身的糊紙老店叫什麼名字？', options: ['新興糊紙店', '茂興齋', '極樂天堂', '複眼叢林'], answer: 0, why: '新興糊紙店位在新北市新莊，傳承了一百二十餘年，張徐展是第四代。' },
  { q: '哪一部作品獲得第 59 屆金馬獎最佳動畫短片？', options: ['《Si So Mi》', '《房間》', '《熱帶複眼》', '《自卑的蝙蝠》'], answer: 2, why: '《熱帶複眼》受臺灣藝陣扮裝啟發，改編自東南亞民間故事「鼠鹿過河」。' },
  { q: '《Si So Mi》的靈感來自什麼？', options: ['廟會的舞龍', '市場裡一隻被壓扁的老鼠', '一場大雨', '老店的招牌'], answer: 1, why: '他想像那隻老鼠不知自己怎麼離開世界，於是為牠編了一支送葬舞。' },
  { q: '張徐展做紙偶時，用哪三樣材料？', options: ['鋁線、舊報紙、漿糊', '黏土、玻璃、膠水', '木頭、布、釘子', '保麗龍、顏料、棉花'], answer: 0, why: '他仿照傳統紙紮手法：先以鋁線做支架，再用舊報紙和糨糊塑造偶的外型。' },
  { q: '張徐展在哪一年成為台灣首位獲得德意志銀行「年度藝術家」的藝術家？', options: ['2016', '2019', '2021', '2024'], answer: 2, why: '2021 年他成為台灣首位獲得此獎項的藝術家。' },
];

export function Quiz() {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = questions[i];

  function choose(k: number) {
    if (sel !== null) return;
    setSel(k);
    if (k === q.answer) setScore(score + 1);
  }
  function next() {
    if (i + 1 >= questions.length) setDone(true);
    else {
      setI(i + 1);
      setSel(null);
    }
  }
  function restart() {
    setI(0);
    setSel(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    const msg = score === questions.length ? '滿分！你已經是糊紙小專家了 🏆' : score >= 4 ? '很厲害！再看看影片，下次挑戰滿分。' : '沒關係，回到上面的介紹與影片，再來一次吧！';
    return (
      <div className="paper-card mx-auto max-w-xl p-8 text-center">
        <p className="font-serif-tc text-6xl font-black text-vermilion">{score}<span className="text-3xl text-ink">/{questions.length}</span></p>
        <p className="mt-3 text-lg font-bold" role="status">{msg}</p>
        <button type="button" onClick={restart} className="mt-6 cursor-pointer border-[1.5px] border-ink bg-vermilion px-7 py-3 font-bold text-white shadow-[4px_4px_0_#2b2117]">再玩一次</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between text-sm font-bold">
        <span>第 {i + 1} / {questions.length} 題</span>
        <span>目前 {score} 分</span>
      </div>
      <div className="mt-2 h-2 border-[1.5px] border-ink bg-paper" aria-hidden="true">
        <div className="h-full bg-mustard transition-all" style={{ width: (i / questions.length) * 100 + '%' }} />
      </div>
      <h4 className="font-serif-tc mt-6 text-2xl font-black leading-snug">{q.q}</h4>
      <ul className="mt-5 space-y-3">
        {q.options.map((o, k) => {
          const show = sel !== null;
          const right = show && k === q.answer;
          const wrong = show && k === sel && k !== q.answer;
          return (
            <li key={o}>
              <button
                type="button"
                disabled={show}
                onClick={() => choose(k)}
                className={'flex w-full cursor-pointer items-center gap-3 border-[1.5px] p-4 text-left font-medium transition disabled:cursor-default ' + (right ? 'border-jade bg-jade/15' : wrong ? 'border-vermilion bg-vermilion/10' : 'border-ink bg-paper enabled:hover:-translate-y-0.5 enabled:hover:shadow-[3px_3px_0_#2b2117]')}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center border-[1.5px] border-ink bg-mustard text-sm font-bold">{'ABCD'[k]}</span>
                <span>{o}</span>
                {right && <span className="ml-auto text-jade" aria-hidden="true">✔</span>}
                {wrong && <span className="ml-auto text-vermilion" aria-hidden="true">✘</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 min-h-24" role="status" aria-live="polite">
        {sel !== null && (
          <>
            <p className="font-bold">{sel === q.answer ? '答對了！' : '再想想～正確答案是 ' + 'ABCD'[q.answer] + '。'}</p>
            <p className="mt-1 text-ink-soft">{q.why}</p>
            <button type="button" onClick={next} className="mt-4 cursor-pointer border-[1.5px] border-ink bg-vermilion px-6 py-2.5 font-bold text-white shadow-[3px_3px_0_#2b2117]">
              {i + 1 >= questions.length ? '看結果' : '下一題'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
