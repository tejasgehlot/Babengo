import type { Kind } from '../data'

const C = '#C8683A'
const INK = '#2A1A12'

export function Art({ kind, tone }: { kind: Kind; tone: string }) {
  return (
    <svg viewBox="0 0 200 200" className="art" aria-hidden="true">
      <rect width="200" height="200" fill={tone} />
      <circle cx="150" cy="48" r="46" fill="#fff" opacity=".28" />
      <ellipse cx="100" cy="176" rx="58" ry="7" fill={INK} opacity=".12" />
      {kind === 'bag' && (
        <g>
          <path d="M58 52 h84 l8 116 a8 8 0 0 1 -8 8 H58 a8 8 0 0 1 -8 -8z" fill="#FBF3E8" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M58 52 q42 -14 84 0" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx="100" cy="112" r="24" fill={C} />
          <path d="M92 108 l6 -6 6 6 m-12 0 q6 10 12 0" stroke="#FBF3E8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === 'treat' && (
        <g>
          <rect x="46" y="86" width="108" height="84" rx="14" fill="#FBF3E8" stroke={INK} strokeWidth="3" />
          <rect x="40" y="66" width="120" height="26" rx="10" fill={C} stroke={INK} strokeWidth="3" />
          <path d="M82 138 c0 -14 36 -14 36 0 c0 14 -36 14 -36 0z" fill={C} />
        </g>
      )}
      {kind === 'toy' && (
        <g>
          <circle cx="100" cy="100" r="54" fill={C} stroke={INK} strokeWidth="3" />
          <path d="M52 86 q48 28 96 0 M52 114 q48 -28 96 0" fill="none" stroke="#FBF3E8" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      {kind === 'bowl' && (
        <g>
          <path d="M40 98 h120 a60 52 0 0 1 -120 0z" fill={C} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="100" cy="98" rx="60" ry="12" fill="#FBF3E8" stroke={INK} strokeWidth="3" />
          <path d="M84 98 c4 -16 28 -16 32 0z" fill="#E9A27F" />
          <path d="M92 130 q8 8 16 0" stroke="#FBF3E8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === 'bed' && (
        <g>
          <ellipse cx="100" cy="132" rx="72" ry="34" fill={C} stroke={INK} strokeWidth="3" />
          <ellipse cx="100" cy="122" rx="52" ry="20" fill="#FBF3E8" stroke={INK} strokeWidth="3" />
          <path d="M86 118 q14 -14 28 0" fill="none" stroke={C} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {kind === 'tank' && (
        <g>
          <rect x="38" y="58" width="124" height="96" rx="10" fill="#fff" opacity=".6" stroke={INK} strokeWidth="3" />
          <path d="M38 96 q31 -12 62 0 t62 0 v50 a8 8 0 0 1 -8 8 H46 a8 8 0 0 1 -8 -8z" fill="#7FB4D0" opacity=".55" />
          <path d="M78 112 q18 -18 36 0 q-18 18 -36 0z M114 112 l14 -9 v18z" fill={C} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="88" cy="110" r="2.5" fill={INK} />
        </g>
      )}
      {kind === 'brush' && (
        <g>
          <rect x="52" y="50" width="96" height="58" rx="18" fill={C} stroke={INK} strokeWidth="3" />
          <path d="M70 108 v22 M86 108 v22 M102 108 v22 M118 108 v22 M134 108 v22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <rect x="90" y="132" width="20" height="38" rx="8" fill="#FBF3E8" stroke={INK} strokeWidth="3" />
        </g>
      )}
    </svg>
  )
}

/** Hand-traced line version of the Little Snouts mark, used for the hero stroke animation. */
export function MarkDraw({ className = '' }: { className?: string }) {
  const p = {
    fill: 'none',
    stroke: C,
    strokeWidth: 17,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <svg viewBox="270 315 490 400" className={className} role="img" aria-label="Little Snouts cat and heart mark">
      <path className="draw d1" pathLength={1} d="M330 520 C298 440 288 392 322 352 C352 326 410 358 452 402" {...p} />
      <path className="draw d1" pathLength={1} d="M694 520 C724 440 738 392 708 352 C678 326 622 358 570 396" {...p} />
      <path className="draw d2" pathLength={1} d="M452 402 C386 442 324 512 326 592 C330 662 404 700 474 672 C506 658 526 638 548 612 C572 586 590 560 576 540 C560 524 530 530 512 550" {...p} />
      <path className="draw d3" pathLength={1} d="M570 396 C532 450 512 498 508 530" {...p} />
      <path className="draw d4" pathLength={1} d="M512 550 C496 530 464 532 452 552 C440 574 456 604 512 634 C570 604 586 574 574 552" {...p} />
      <path className="draw d5" pathLength={1} d="M616 436 C660 470 690 520 700 562 C710 640 640 700 570 666 C542 652 524 638 512 634" {...p} />
    </svg>
  )
}
