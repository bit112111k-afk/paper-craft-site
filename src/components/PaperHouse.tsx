/* 以 SVG 畫的「紙糊小屋」三階段：竹骨架 → 糊底紙 → 彩繪完成（極簡線條風） */
export function PaperHouse({ stage, className = '' }: { stage: 1 | 2 | 3; className?: string }) {
  const line = '#141412';
  const wall = stage === 1 ? 'none' : stage === 2 ? '#ebe8df' : '#ffffff';
  const roof = stage === 1 ? 'none' : stage === 2 ? '#e1ddd2' : '#e5432d';
  const door = stage === 3 ? '#141412' : 'none';
  const win = stage === 3 ? '#f6c9c0' : 'none';
  const id = 'news' + stage;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={['竹骨架', '糊上底紙', '彩繪完成'][stage - 1] + '的紙糊小屋'}>
      <defs>
        <pattern id={id} width="8" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="2" x2="6" y2="2" stroke="#141412" strokeWidth="0.8" opacity="0.18" />
          <line x1="0" y1="4.6" x2="7" y2="4.6" stroke="#141412" strokeWidth="0.8" opacity="0.14" />
        </pattern>
      </defs>
      <rect x="45" y="92" width="110" height="78" fill={wall} stroke={line} strokeWidth="2.4" strokeLinejoin="round" />
      {stage === 2 && <rect x="45" y="92" width="110" height="78" fill={'url(#' + id + ')'} />}
      <polygon points="26,96 100,40 174,96" fill={roof} stroke={line} strokeWidth="2.4" strokeLinejoin="round" />
      {stage === 2 && <polygon points="26,96 100,40 174,96" fill={'url(#' + id + ')'} />}
      <rect x="88" y="124" width="26" height="46" fill={door} stroke={line} strokeWidth="2.2" />
      <rect x="58" y="108" width="20" height="20" fill={win} stroke={line} strokeWidth="2.2" />
      <rect x="122" y="108" width="20" height="20" fill={win} stroke={line} strokeWidth="2.2" />
      {stage === 1 && (
        <g stroke={line} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.55">
          <path d="M45 92 L155 170 M155 92 L45 170" />
          <path d="M100 40 V92" />
          <path d="M63 70 L137 70" />
        </g>
      )}
      {stage === 1 &&
        [[45, 92], [155, 92], [45, 170], [155, 170], [100, 40], [26, 96], [174, 96]].map(([x, y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="3.6" fill="#fafaf7" stroke={line} strokeWidth="2" />
        ))}
    </svg>
  );
}
