// 작은 말풍선 모양 라벨
export default function Badge({ children, emoji }) {
  return (
    <span className="badge">
      {emoji && <span aria-hidden="true">{emoji}</span>}
      {children}
    </span>
  )
}
