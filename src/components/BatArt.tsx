/* 《自卑的蝙蝠》示意圖（自繪，非作品截圖）：倒掛的紙糊蝙蝠 */
export function BatArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 180" className={className} role="img" aria-label="倒掛的紙糊蝙蝠示意圖">
      <rect width="320" height="180" fill="#f7d4de" />
      <g stroke="#2b2117" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* 掛繩與橫桿 */}
        <path d="M30 14 H290" strokeWidth="5" stroke="#a97b2f" />
        <path d="M160 14 V52" />
        {/* 翅膀（竹骨架＋糊紙） */}
        <path d="M150 74 C120 62 80 70 44 110 C70 100 86 104 98 120 C108 108 126 108 140 122 L152 100 Z" fill="#fffaf0" />
        <path d="M170 74 C200 62 240 70 276 110 C250 100 234 104 222 120 C212 108 194 108 180 122 L168 100 Z" fill="#fffaf0" />
        <path d="M148 80 L60 108 M148 86 L98 120 M148 90 L140 122 M172 80 L260 108 M172 86 L222 120 M172 90 L180 122" stroke="#a97b2f" strokeWidth="2" />
        {/* 身體（倒掛：頭在下） */}
        <ellipse cx="160" cy="80" rx="19" ry="26" fill="#d6402b" />
        <path d="M144 94 L138 112 L152 106 Z M176 94 L182 112 L168 106 Z" fill="#d6402b" />
        <circle cx="160" cy="116" r="17" fill="#fffaf0" />
        {/* 耳朵 */}
        <path d="M146 124 L138 144 L156 130 Z M174 124 L182 144 L164 130 Z" fill="#fffaf0" />
      </g>
      {/* 表情：害羞的眼睛與腮紅 */}
      <path d="M150 112 q4 4 8 0 M162 112 q4 4 8 0" stroke="#2b2117" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="148" cy="121" r="3.5" fill="#ee8fa6" />
      <circle cx="172" cy="121" r="3.5" fill="#ee8fa6" />
      <path d="M156 124 q4 3 8 0" stroke="#2b2117" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
