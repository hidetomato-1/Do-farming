// 마인 코인 표시
import { useId } from 'react'

export function CoinIcon({ size = 18 }) {
  // 아이콘마다 고유한 이름을 써야 숨겨진 복사본 때문에 색이 사라지지 않아요
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={`coin${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd66b" />
          <stop offset="1" stopColor="#ff9a3c" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12.8" r="10" fill="#e0782a" />
      <circle cx="12" cy="11.5" r="10" fill={`url(#coin${id})`} />
      <circle cx="12" cy="11.5" r="6.8" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" />
      <path d="M8.8 14.6V8.8l3.2 3.2 3.2-3.2v5.8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.6" cy="7.2" r="1.3" fill="#fff" opacity=".8" />
    </svg>
  )
}

export default function CoinBadge({ amount = 0 }) {
  return (
    <span className="coin-badge" title="지갑 코인">
      <CoinIcon size={20} />
      <strong>{amount.toLocaleString()}</strong>
    </span>
  )
}
