// 레퍼런스의 "──◆ 배지 ◆──" 모양 섹션 표시
export default function Badge({ children }) {
  return (
    <span className="badge-orn">
      <span className="orn orn-l" aria-hidden="true" />
      <span className="badge-pill">{children}</span>
      <span className="orn orn-r" aria-hidden="true" />
    </span>
  )
}
