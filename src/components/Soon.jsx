// "다음 단계에서 만들어요" 안내 띠
export default function Soon({ step, children }) {
  return (
    <div className="soon">
      <span className="soon-chip">{step}단계</span>
      <span>{children}</span>
    </div>
  )
}
