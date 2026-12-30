import { useMemo, useState } from 'react';
import { craftSteps } from '../../data/knowledge';

function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  do {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
  } while (a.every((v, i) => v === i));
  return a;
}

export function OrderGame() {
  const n = craftSteps.length;
  const [round, setRound] = useState(0);
  const deck = useMemo(() => shuffled(n), [n, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [tries, setTries] = useState(0);

  const full = picked.length === n;
  const correct = picked.filter((v, i) => v === i).length;
  const won = checked && correct === n;

  function pick(i: number) {
    if (checked && !won) setChecked(false);
    if (picked.includes(i) || won) return;
    setPicked([...picked, i]);
  }
  function unpick(slot: number) {
    if (won) return;
    setChecked(false);
    setPicked(picked.filter((_, k) => k !== slot));
  }
  function check() {
    setChecked(true);
    setTries(tries + 1);
  }
  function restart() {
    setRound(round + 1);
    setPicked([]);
    setChecked(false);
    setTries(0);
  }

  return (
    <div>
      <p className="text-ink-soft">把左邊的工序卡片，依「第一步 → 最後一步」的順序點進右邊的格子。點已放入的格子可以拿回來。</p>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h4 className="num">工序卡片</h4>
          <ul className="mt-3 space-y-3">
            {deck.map((i) => {
              const used = picked.includes(i);
              return (
                <li key={i}>
                  <button type="button" disabled={used || won} onClick={() => pick(i)} data-state={used ? 'used' : undefined} className="tile w-full p-4">
                    <span className="font-bold">{craftSteps[i].name}</span>
                    <span className="mt-1 block text-sm text-ink-soft">{craftSteps[i].text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h4 className="num">你的順序</h4>
          <ol className="mt-3 space-y-3">
            {Array.from({ length: n }, (_, slot) => {
              const v = picked[slot];
              const filled = v !== undefined;
              const state = checked && filled ? (v === slot ? 'ok' : 'bad') : filled ? undefined : 'empty';
              return (
                <li key={slot}>
                  <button
                    type="button"
                    disabled={!filled || won}
                    onClick={() => unpick(slot)}
                    data-state={state}
                    aria-label={filled ? '第 ' + (slot + 1) + ' 步：' + craftSteps[v].name + '（點擊取回）' : '第 ' + (slot + 1) + ' 步：空格'}
                    className="tile flex min-h-16 w-full items-center gap-4 p-3"
                  >
                    <span className="num grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong !text-ink">{slot + 1}</span>
                    <span className="font-bold">{filled ? craftSteps[v].name : <span className="font-normal text-ink-soft">放這裡…</span>}</span>
                    {state === 'ok' && <span className="ml-auto text-[#1f9d6b]" aria-hidden="true">✔</span>}
                    {state === 'bad' && <span className="ml-auto text-vermilion" aria-hidden="true">✘</span>}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" disabled={!full || won} onClick={check} className="btn btn-primary">檢查答案</button>
            <button type="button" onClick={restart} className="btn btn-ghost">重新洗牌</button>
            <span className="text-sm text-ink-soft">已嘗試 {tries} 次</span>
          </div>

          <p className="mt-5 min-h-7 font-semibold" role="status" aria-live="polite">
            {won
              ? '🎉 全部答對！' + (tries === 1 ? '一次就成功，你是糊紙小達人！' : '你只花了 ' + tries + ' 次就找到正確順序。')
              : checked
                ? '答對 ' + correct + ' / ' + n + ' 格，再調整看看～'
                : full
                  ? '排好了嗎？按「檢查答案」。'
                  : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
