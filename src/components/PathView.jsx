// ─────────────────────────────────────────────
// "내가 가는 길" 그림
// 아래에서 위로 구불구불한 길이 있고, 코인 1개마다 길 옆에 식물이 하나씩 자라요.
// 레벨이 끝날 때마다 길 위의 깃발이 하나씩 켜져요.
// theme: 상점 테마(바닷속·사막…)의 바탕색을 받아서 그려요.
// ─────────────────────────────────────────────
import { useId } from 'react'
import { COINS_PER_PATH, LEVELS_PER_PATH, levelEndCoins, getTheme } from '../lib/rules.js'

const W = 220
const H = 440
const TOP = 36
const BOTTOM = H - 28
const TOTAL = COINS_PER_PATH

const roadX = (t) => W / 2 + 50 * Math.sin(t * Math.PI * 3)
const roadY = (t) => BOTTOM - t * (BOTTOM - TOP)

const ROAD = Array.from({ length: 121 }, (_, i) => {
  const t = i / 120
  return `${i === 0 ? 'M' : 'L'}${roadX(t).toFixed(1)} ${roadY(t).toFixed(1)}`
}).join(' ')

// 식물 자리를 미리 계산 (항상 같은 자리에 자라도록)
const SPOTS = Array.from({ length: TOTAL }, (_, i) => {
  const t = (i + 0.5) / TOTAL
  const side = i % 2 === 0 ? -1 : 1
  const wobble = ((i * 37) % 11) - 5
  return {
    x: roadX(t) + side * (24 + ((i * 13) % 12)) + wobble * 0.5,
    y: roadY(t) + wobble * 0.8,
    scale: 0.78 + ((i * 7) % 5) * 0.07,
  }
})

/** 식물 한 그루. grown=false면 아직 새싹 단계 */
function Plant({ x, y, scale, kind, grown }) {
  const leaves = (
    <>
      <path d="M0 0 V-10" stroke="#5bb85f" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M0 -4 C-6 -5 -8 -9 -7 -11 C-3 -10 -1 -7 0 -4Z" fill="#6fcf6b" />
      <path d="M0 -6 C6 -7 8 -11 7 -13 C3 -12 1 -9 0 -6Z" fill="#8fdd7c" />
    </>
  )
  let top = null
  if (grown) {
    if (kind === 'tulip') {
      top = <path d="M-4 -12 L-4 -17 L-2 -15 L0 -18 L2 -15 L4 -17 L4 -12 Q0 -8 -4 -12Z" fill="#ff7a6b" />
    } else if (kind === 'sunflower') {
      top = (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
            <ellipse key={r} cx="0" cy="-17.5" rx="1.6" ry="3" fill="#ffc53d" transform={`rotate(${r} 0 -14)`} />
          ))}
          <circle cx="0" cy="-14" r="2.4" fill="#a0612b" />
        </g>
      )
    } else if (kind === 'blossom') {
      top = (
        <g>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-16.5" r="2.3" fill="#ffb3cc" transform={`rotate(${r} 0 -13.5)`} />
          ))}
          <circle cx="0" cy="-13.5" r="1.4" fill="#ffe27a" />
        </g>
      )
    } else if (kind === 'tree') {
      top = (
        <g>
          <circle cx="0" cy="-15" r="7" fill="#5cc36a" />
          <circle cx="-2.5" cy="-16" r="1.4" fill="#ff5f57" />
          <circle cx="3" cy="-13" r="1.4" fill="#ff5f57" />
        </g>
      )
    } else {
      top = <circle cx="0" cy="-12" r="2.2" fill="#ffd166" />
    }
  }
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${grown ? scale : scale * 0.8})`} className="plant">
      <ellipse cx="0" cy="1" rx="5" ry="1.6" fill="#000" opacity=".08" />
      {leaves}
      {top}
    </g>
  )
}

export default function PathView({ coinsInPath = 0, level = 1, plantKind = 'sprout', themeId = 'meadow', compact = false }) {
  const id = useId().replace(/:/g, '')
  const theme = getTheme(themeId)
  const grown = Math.min(coinsInPath, TOTAL)
  const litLength = (grown / TOTAL) * 100

  return (
    <svg
      className={`path-view ${compact ? 'compact' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`식물 ${grown}그루가 자란 길, 레벨 ${level}`}
    >
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.colors.sky} />
          <stop offset="1" stopColor={theme.colors.ground} />
        </linearGradient>
        <linearGradient id={`lit${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffa24c" />
          <stop offset=".5" stopColor="#ff7a6b" />
          <stop offset="1" stopColor="#ff8fb8" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={W} height={H} rx="22" fill={`url(#sky${id})`} />
      {/* 길 바탕 */}
      <path d={ROAD} stroke="#fff" strokeWidth="24" fill="none" strokeLinecap="round" opacity=".9" />
      <path d={ROAD} stroke={theme.colors.road} strokeWidth="18" fill="none" strokeLinecap="round" />
      {/* 걸어온 길 */}
      <path d={ROAD} stroke={`url(#lit${id})`} strokeWidth="7" fill="none" strokeLinecap="round" pathLength="100" strokeDasharray={`${litLength} 100`} />
      <path d={ROAD} stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="1 6" fill="none" strokeLinecap="round" />

      {SPOTS.slice(0, grown).map((s, i) => {
        // 이미 끝난 레벨의 식물은 다 자란 모습, 지금 레벨의 식물은 새싹
        const grownUp = i < levelEndCoins(level - 1)
        return <Plant key={i} {...s} kind={plantKind} grown={grownUp} />
      })}

      {Array.from({ length: LEVELS_PER_PATH }, (_, k) => {
        const t = levelEndCoins(k + 1) / TOTAL
        const done = grown >= levelEndCoins(k + 1)
        const current = k + 1 === level && !done
        return (
          <g key={k} transform={`translate(${roadX(t).toFixed(1)} ${roadY(t).toFixed(1)})`}>
            <circle r={current ? 9.5 : 8} cy="1.5" fill="#000" opacity=".1" />
            <circle r={current ? 9.5 : 8} className={done ? 'stop done' : current ? 'stop current' : 'stop'} />
            <text y="3.3" textAnchor="middle" className={`stop-label ${done ? 'on' : ''}`}>{k + 1}</text>
          </g>
        )
      })}

      {/* 출발점 */}
      <g transform={`translate(${roadX(0)} ${roadY(0)})`}>
        <circle r="6" fill="#fff" />
        <circle r="3.5" fill="#ff7a6b" />
      </g>
    </svg>
  )
}
