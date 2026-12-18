import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'

export default function Records() {
  return (
    <div className="page">
      <PageHeader emoji="📒" eyebrow="기록" title="내가 걸어온 기록" desc="참은 숏폼, 집중, 구매 기록과 월별 지출을 한눈에 봐요." />
      <div className="records-grid">
        <section className="card empty"><span className="empty-emoji">✋</span><p>숏폼 참기</p></section>
        <section className="card empty"><span className="empty-emoji">⏱️</span><p>집중 기록</p></section>
        <section className="card empty"><span className="empty-emoji">🎯</span><p>목표 기록</p></section>
        <section className="card empty"><span className="empty-emoji">🛒</span><p>구매 기록</p></section>
      </div>
      <Soon step={8}>기능을 만들 때마다 기록이 쌓이고, 8단계에서 화면을 완성해요.</Soon>
    </div>
  )
}
