import { useState } from 'react';
import { OrderGame } from '../games/OrderGame';
import { HouseBuilder } from '../games/HouseBuilder';
import { Quiz } from '../games/Quiz';

const games = [
  { id: 'order', name: '糊紙工序排排看', sub: '排序遊戲', icon: '①' },
  { id: 'house', name: '紙糊小屋設計師', sub: '創作遊戲', icon: '②' },
  { id: 'quiz', name: '糊紙知識小測驗', sub: '問答遊戲', icon: '③' },
] as const;

export function Games() {
  const [g, setG] = useState<(typeof games)[number]['id']>('order');
  return (
    <section id="game" className="mx-auto max-w-6xl px-5 py-24">
      <p className="font-bold tracking-widest text-vermilion">05 ／ 玩一玩</p>
      <h2 className="font-serif-tc mt-3 text-4xl font-black leading-tight sm:text-5xl">邊玩邊學的糊紙小遊戲</h2>
      <p className="mt-4 max-w-2xl text-ink-soft">三個小遊戲，用來複習前面學到的工序與張徐展的故事，也可以直接設計一間屬於你的紙糊小屋。</p>

      <div className="mt-10 flex flex-wrap gap-3" role="tablist" aria-label="選擇遊戲">
        {games.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={g === x.id}
            onClick={() => setG(x.id)}
            className={'cursor-pointer border-[1.5px] border-ink px-5 py-3 text-left transition ' + (g === x.id ? 'bg-ink text-paper shadow-[4px_4px_0_#d6402b]' : 'bg-paper shadow-[3px_3px_0_#2b2117] hover:-translate-y-0.5')}
          >
            <span className="text-xs opacity-70">{x.icon} {x.sub}</span>
            <span className="font-serif-tc block text-lg font-bold">{x.name}</span>
          </button>
        ))}
      </div>

      <div className="paper-card mt-6 p-6 sm:p-10" role="tabpanel">
        {g === 'order' && <OrderGame />}
        {g === 'house' && <HouseBuilder />}
        {g === 'quiz' && <Quiz />}
      </div>
    </section>
  );
}
