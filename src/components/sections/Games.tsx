import { useState } from 'react';
import { OrderGame } from '../games/OrderGame';
import { HouseBuilder } from '../games/HouseBuilder';
import { Quiz } from '../games/Quiz';

const games = [
  { id: 'order', name: '糊紙工序排排看' },
  { id: 'house', name: '紙糊小屋設計師' },
  { id: 'quiz', name: '糊紙知識小測驗' },
] as const;

export function Games() {
  const [g, setG] = useState<(typeof games)[number]['id']>('order');
  return (
    <section id="game" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24">
      <p className="eyebrow">05 — 玩一玩</p>
      <h2 className="h2 mt-4">邊玩邊學的糊紙小遊戲。</h2>
      <p className="mt-4 max-w-2xl text-ink-soft">三個小遊戲，用來複習前面學到的工序與張徐展的故事，也可以直接設計一間屬於你的紙糊小屋。</p>

      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="選擇遊戲">
        {games.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={g === x.id} onClick={() => setG(x.id)} className="chip">
            <span className="mr-1.5 opacity-60">0{i + 1}</span>{x.name}
          </button>
        ))}
      </div>

      <div className="card mt-6 p-6 sm:p-10" role="tabpanel">
        {g === 'order' && <OrderGame />}
        {g === 'house' && <HouseBuilder />}
        {g === 'quiz' && <Quiz />}
      </div>
      </div>
    </section>
  );
}
