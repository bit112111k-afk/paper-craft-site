/* 以 SVG 畫的「紙糊小屋」三階段：竹骨架 → 糊底紙 → 彩繪完成 */
export function PaperHouse({ stage, className = '' }: { stage: 1 | 2 | 3; className?: string }) {
  const bamboo = '#a97b2f';
  const wall = stage === 1 ? 'none' : stage === 2 ? '#f1e8d2' : '#f4cf72';
  const roof = stage === 1 ? 'none' : stage === 2 ? '#e9dfc6' : '#d6402b';
  const door = stage === 3 ? '#1f3a5f' : stage === 2 ? '#e9dfc6' : 'none';
  const win = stage === 3 ? '#ee8fa6' : 'none';
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={['竹骨架', '糊上底紙', '彩繪完成'][stage - 1] + '的紙糊小屋'}>
      <defs>
        <pattern id={'news' + stage} width="8" height="6" patternUnits="userSpaceOnUse">
          <rect width="8" height="6" fill="none" />
          <line x1="0" y1="2" x2="6" y2="2" stroke="#8a7a60" strokeWidth="0.9" opacity="0.5" />
          <line x1="0" y1="4.6" x2="7" y2="4.6" stroke="#8a7a60" strokeWidth="0.9" opacity="0.4" />
        </pattern>
      </defs>
      {/* 牆 */}
      <rect x="45" y="92" width="110" height="78" fill={wall} stroke={bamboo} strokeWidth="3.5" strokeLinejoin="round" />
      {stage === 2 && <rect x="45" y="92" width="110" height="78" fill={'url(#news' + stage + ')'} />}
      {/* 屋頂 */}
      <polygon points="26,96 100,40 174,96" fill={roof} stroke={bamboo} strokeWidth="3.5" strokeLinejoin="round" />
      {stage === 2 && <polygon points="26,96 100,40 174,96" fill={'url(#news' + stage + ')'} />}
      {stage === 3 &&
        [0, 1, 2].map((i) => (
          <path key={i} d={'M' + (48 + i * 6) + ' ' + (88 - i * 14) + ' H' + (152 - i * 6)} stroke="#fff" strokeWidth="1.6" opacity="0.55" strokeDasharray="6 5" />
        ))}
      {/* 門窗 */}
      <rect x="88" y="124" width="26" height="46" fill={door} stroke={bamboo} strokeWidth="3" />
      <rect x="58" y="108" width="20" height="20" fill={win} stroke={bamboo} strokeWidth="3" />
      <rect x="122" y="108" width="20" height="20" fill={win} stroke={bamboo} strokeWidth="3" />
      {/* 骨架交叉竹篾 */}
      {stage === 1 && (
        <g stroke={bamboo} strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M45 92 L155 170 M155 92 L45 170" opacity="0.7" />
          <path d="M100 40 V92" />
          <path d="M63 70 L137 70" />
        </g>
      )}
      {/* 紮點 */}
      {stage === 1 &&
        [[45, 92], [155, 92], [45, 170], [155, 170], [100, 40], [26, 96], [174, 96]].map(([x, y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="4" fill="#fffaf0" stroke={bamboo} strokeWidth="2.5" />
        ))}
    </svg>
  );
}
