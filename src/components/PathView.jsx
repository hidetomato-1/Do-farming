// ─────────────────────────────────────────────
// "내가 가는 길" 그림
// 아래에서 위로 구불구불한 길이 있고, 코인 1개마다 길 옆에 식물이 하나씩 자라요.
// 10코인마다 길 위의 깃발(레벨)이 하나씩 밝아져요.
// ─────────────────────────────────────────────
import { GROWTH } from '../lib/rules.js'

const W = 220
const H = 440
const TOP = 34
const BOTTOM = H - 26
const TOTAL = GROWTH.coinsPerLevel * GROWTH.levelsPerPath // 한 길에 식물 100개

// 길의 가로 위치: 세로 위치(t: 0=출발, 1=도착)에 따라 좌우로 굽어요
const roadX = (t) => W / 2 + 52 * Math.sin(t * Math.PI * 3)
const roadY = (t) => BOTTOM - t * (BOTTOM - TOP)

function roadPath() {
  let d = ''
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    d += `${i === 0 ? 'M' : 'L'}${roadX(t).toFixed(1)} ${roadY(t).toFixed(1)} `
  }
  return d
}
const ROAD = roadPath()

// 식물 위치를 미리 계산해 둬요 (항상 같은 자리에 자라도록)
const SPOTS = Array.from({ length: TOTAL }, (_, i) => {
  const t = (i + 0.5) / TOTAL
  const side = i % 2 === 0 ? -1 : 1
  const wobble = ((i * 37) % 11) - 5 // 줄 맞춘 느낌이 안 나게 살짝 흔들기
  return {
    x: roadX(t) + side * (25 + ((i * 13) % 9)) + wobble * 0.6,
    y: roadY(t) + wobble,
    scale: 0.8 + ((i * 7) % 5) * 0.08,
  }
})

function Plant({ x, y, scale, kind, bloom }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="plant">
      <path d="M0 0 V-11" stroke="#7fd99a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M0 -5 C-6 -6 -8 -10 -7 -12 C-3 -11 -1 -8 0 -5Z" fill="#5fcf86" />
      <path d="M0 -7 C6 -8 8 -12 7 -14 C3 -13 1 -10 0 -7Z" fill="#8be3a4" />
      {bloom && kind !== 'sprout' && (
        kind === 'tree' ? (
          <circle cx="0" cy="-15" r="6" fill="url(#bloomGrad)" opacity=".95" />
        ) : kind === 'lavender' ? (
          <g fill="#c58cff">
            <circle cx="0" cy="-13" r="1.6" /><circle cx="0" cy="-16" r="1.5" /><circle cx="0" cy="-19" r="1.3" />
          </g>
        ) : (
          <g>
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="0" cy="-15.5" rx="1.8" ry="3" fill={kind === 'blossom' ? '#ffd1e8' : '#ff9fd0'} transform={`rotate(${r} 0 -12.5)`} />
            ))}
            <circle cx="0" cy="-12.5" r="1.5" fill="#fff1a8" />
          </g>
        )
      )}
    </g>
  )
}

export default function PathView({ coinsInPath = 0, level = 1, plantKind = 'sprout' }) {
  const grown = Math.min(coinsInPath, TOTAL)

  return (
    <svg className="path-view" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`식물 ${grown}개가 자란 길, 레벨 ${level}`}>
      <defs>
        <linearGradient id="roadGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#8e2de2" />
          <stop offset=".55" stopColor="#c13fd0" />
          <stop offset="1" stopColor="#ffb6d9" />
        </linearGradient>
        <radialGradient id="bloomGrad">
          <stop offset="0" stopColor="#ffd1ea" />
          <stop offset="1" stopColor="#b44be0" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* 길 바탕(아직 안 걸은 부분) */}
      <path d={ROAD} stroke="#ffffff" strokeOpacity=".07" strokeWidth="22" fill="none" strokeLinecap="round" />
      {/* 걸어온 길(빛나는 부분) */}
      <path
        d={ROAD}
        stroke="url(#roadGrad)"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray={`${grown} 100`}
        filter="url(#glow)"
      />
      <path d={ROAD} stroke="#ffffff" strokeOpacity=".18" strokeWidth="1" strokeDasharray="2 5" fill="none" />

      {/* 식물 */}
      {SPOTS.slice(0, grown).map((s, i) => {
        const levelOfPlant = Math.floor(i / GROWTH.coinsPerLevel) + 1
        return <Plant key={i} {...s} kind={plantKind} bloom={levelOfPlant < level} />
      })}

      {/* 레벨 깃발 */}
      {Array.from({ length: GROWTH.levelsPerPath }, (_, k) => {
        const t = (k + 1) / GROWTH.levelsPerPath
        const done = k + 1 < level || grown >= (k + 1) * GROWTH.coinsPerLevel
        const current = k + 1 === level && !done
        return (
          <g key={k} transform={`translate(${roadX(t)} ${roadY(t)})`}>
            <circle r={current ? 9 : 7} className={done ? 'stop done' : current ? 'stop current' : 'stop'} />
            <text y="3.5" textAnchor="middle" className="stop-label">{k + 1}</text>
          </g>
        )
      })}

      {/* 출발점 */}
      <circle cx={roadX(0)} cy={roadY(0)} r="4" fill="#ffb6d9" filter="url(#glow)" />
    </svg>
  )
}
