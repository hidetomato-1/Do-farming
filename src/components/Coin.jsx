// 마인 코인 표시
import { useId } from 'react'

export function CoinIcon({ size = 18 }) {
  // 아이콘마다 고유한 이름을 써야 숨겨진 복사본 때문에 색이 사라지지 않아요
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={`coin${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd1ea" />
          <stop offset="1" stopColor="#ffa3ce" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#coin${id})`} />
      <circle cx="12" cy="12" r="7" fill="none" stroke="#33101f" strokeOpacity=".35" strokeWidth="1.4" />
      <path d="M8.5 15.5V9l3.5 3.5L15.5 9v6.5" fill="none" stroke="#33101f" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function CoinBadge({ amount = 0 }) {
  return (
    <span className="coin-badge" title="마인 코인">
      <CoinIcon />
      <strong>{amount.toLocaleString()}</strong>
    </span>
  )
}
