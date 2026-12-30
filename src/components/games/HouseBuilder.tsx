import { useRef, useState } from 'react';

const walls = [
  { c: '#ffffff', n: '宣紙白' }, { c: '#f4cf72', n: '芒果黃' }, { c: '#f6b8c8', n: '櫻花粉' }, { c: '#bfe3d4', n: '薄荷綠' }, { c: '#c9d8ef', n: '天空藍' },
];
const roofs = [
  { c: '#e5432d', n: '朱紅' }, { c: '#141412', n: '墨黑' }, { c: '#1f3a5f', n: '靛藍' }, { c: '#2f8a73', n: '翡翠綠' }, { c: '#eaa92f', n: '金黃' },
];
const doors = roofs;
const windows = [
  { c: '#ee8fa6', n: '桃紅' }, { c: '#9fd0f0', n: '淺藍' }, { c: '#fff1b0', n: '亮黃' }, { c: '#ffffff', n: '純白' },
];
const MAX_PASTE = 5;

function Swatches({ label, items, value, onChange }: { label: string; items: { c: string; n: string }[]; value: string; onChange: (c: string) => void }) {
  return (
    <fieldset>
      <legend className="num">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((it) => (
          <button
            key={it.c}
            type="button"
            aria-label={label + '：' + it.n}
            aria-pressed={value === it.c}
            onClick={() => onChange(it.c)}
            style={{ backgroundColor: it.c }}
            className={'h-9 w-9 cursor-pointer rounded-full border border-line-strong transition ' + (value === it.c ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-white' : 'hover:scale-105')}
          />
        ))}
      </div>
    </fieldset>
  );
}

export function HouseBuilder() {
  const [stage, setStage] = useState(1); // 1 紮骨架 2 糊底紙 3 彩繪 4 完成
  const [pasted, setPasted] = useState(0);
  const [wall, setWall] = useState(walls[0].c);
  const [roof, setRoof] = useState(roofs[0].c);
  const [door, setDoor] = useState(roofs[1].c);
  const [win, setWin] = useState(windows[0].c);
  const svgRef = useRef<SVGSVGElement>(null);

  const bamboo = '#141412';
  const paperOpacity = stage >= 3 ? 1 : pasted / MAX_PASTE;
  const painted = stage >= 3;

  const titles = ['① 紮骨架', '② 糊底紙', '③ 彩繪上色', '④ 完成！'];
  const hints = [
    '先用竹篾紮出房子的骨架：四面牆、屋頂與門窗框。準備好了就進入下一步。',
    '傳統糊紙最重要的就是「糊」。每按一次，就沾漿糊貼上一張報紙，貼滿 ' + MAX_PASTE + ' 張吧！',
    '底紙乾了，換你上色。挑選牆、屋頂、門和窗的顏色。',
    '你的紙糊小屋完成了！可以下載圖片、或重新設計一間。',
  ];

  function reset() {
    setStage(1);
    setPasted(0);
  }

  function download() {
    const svg = svgRef.current;
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#fafaf7';
      ctx.fillRect(0, 0, 800, 800);
      ctx.drawImage(img, 0, 0, 800, 800);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = '我的紙糊小屋.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  }

  return (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
      <div className="card mx-auto w-full max-w-sm bg-paper p-6">
        <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-full" role="img" aria-label="你正在製作的紙糊小屋">
          <defs>
            <pattern id="hb-news" width="8" height="6" patternUnits="userSpaceOnUse">
              <rect width="8" height="6" fill="#ebe8df" />
              <line x1="0" y1="2" x2="6" y2="2" stroke="#141412" strokeWidth="0.8" opacity="0.2" />
              <line x1="0" y1="4.6" x2="7" y2="4.6" stroke="#141412" strokeWidth="0.8" opacity="0.15" />
            </pattern>
          </defs>
          {/* 牆 */}
          <rect x="45" y="92" width="110" height="78" fill={painted ? wall : 'url(#hb-news)'} fillOpacity={paperOpacity} stroke={bamboo} strokeWidth="2.4" strokeLinejoin="round" />
          {/* 屋頂 */}
          <polygon points="26,96 100,40 174,96" fill={painted ? roof : 'url(#hb-news)'} fillOpacity={paperOpacity} stroke={bamboo} strokeWidth="2.4" strokeLinejoin="round" />
          {painted && [0, 1, 2].map((i) => <path key={i} d={'M' + (48 + i * 6) + ' ' + (88 - i * 14) + ' H' + (152 - i * 6)} stroke="#fff" strokeWidth="1.6" opacity="0.55" strokeDasharray="6 5" />)}
          {/* 門窗 */}
          <rect x="88" y="124" width="26" height="46" fill={painted ? door : 'none'} stroke={bamboo} strokeWidth="3" />
          <rect x="58" y="108" width="20" height="20" fill={painted ? win : 'none'} stroke={bamboo} strokeWidth="3" />
          <rect x="122" y="108" width="20" height="20" fill={painted ? win : 'none'} stroke={bamboo} strokeWidth="3" />
          {/* 骨架交叉與紮點（糊紙前較明顯） */}
          {stage < 3 && (
            <g stroke={bamboo} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity={1 - pasted / (MAX_PASTE * 1.4)}>
              <path d="M45 92 L155 170 M155 92 L45 170" opacity="0.7" />
              <path d="M100 40 V92" />
              <path d="M63 70 L137 70" />
            </g>
          )}
          {stage < 3 && [[45, 92], [155, 92], [45, 170], [155, 170], [100, 40], [26, 96], [174, 96]].map(([x, y]) => (
            <circle key={x + '-' + y} cx={x} cy={y} r="4" fill="#fafaf7" stroke={bamboo} strokeWidth="2" />
          ))}
          {stage === 4 && <text x="100" y="192" textAnchor="middle" fontSize="11" fill="#2b2117">我的紙糊小屋</text>}
        </svg>
      </div>

      <div>
        <ol className="flex flex-wrap gap-2" aria-label="製作進度">
          {titles.map((t, i) => (
            <li key={t} aria-current={stage === i + 1 ? 'step' : undefined} className={'rounded-full border px-3 py-1 text-sm font-medium ' + (stage === i + 1 ? 'border-ink bg-ink text-white' : stage > i + 1 ? 'border-line-strong bg-paper-deep' : 'border-line text-ink-soft')}>
              {t}
            </li>
          ))}
        </ol>
        <p className="mt-4 min-h-14 text-ink-soft" role="status" aria-live="polite">{hints[stage - 1]}</p>

        {stage === 2 && (
          <div className="mt-4">
            <button
              type="button"
              disabled={pasted >= MAX_PASTE}
              onClick={() => setPasted(pasted + 1)}
              className="btn btn-primary"
            >
              沾漿糊，貼一張報紙（{pasted}/{MAX_PASTE}）
            </button>
            <div className="mt-4 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div className="h-full rounded-full bg-vermilion transition-all" style={{ width: (pasted / MAX_PASTE) * 100 + '%' }} />
            </div>
          </div>
        )}

        {stage === 3 && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Swatches label="牆面" items={walls} value={wall} onChange={setWall} />
            <Swatches label="屋頂" items={roofs} value={roof} onChange={setRoof} />
            <Swatches label="大門" items={doors} value={door} onChange={setDoor} />
            <Swatches label="窗戶" items={windows} value={win} onChange={setWin} />
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {stage < 4 && (
            <button
              type="button"
              disabled={stage === 2 && pasted < MAX_PASTE}
              onClick={() => setStage(stage + 1)}
              className="btn btn-primary"
            >
              {stage === 1 ? '骨架紮好了，下一步' : stage === 2 ? '糊好了，去上色' : '完成作品'}
            </button>
          )}
          {stage === 4 && (
            <button type="button" onClick={download} className="btn btn-primary">
              下載圖片（PNG）
            </button>
          )}
          {stage > 1 && (
            <button type="button" onClick={reset} className="btn btn-ghost">
              重新開始
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
