import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import Icon from '../components/Icon.jsx'

export default function Records() {
  return (
    <div className="page">
      <PageHeader eyebrow="내 기록" title="내가 걸어온 기록" desc="집중 기록, 참은 구매와 산 구매, 월별 지출을 한눈에 봐요." />
      <div className="records-grid">
        <section className="card empty"><span className="empty-emoji">⏱️</span><p>집중 기록</p></section>
        <section className="card empty"><span className="empty-emoji">🛒</span><p>구매 기록</p></section>
      </div>
      <Link to="/wrong-notes" className="action">
        <span className="action-emoji">📒</span>
        <span className="action-text"><strong>오답 노트</strong><small>틀린 문제 다시 보기</small></span>
        <Icon name="arrow" />
      </Link>
      <Soon step={3}>각 기능을 만들 때마다 기록이 여기에 하나씩 쌓여요.</Soon>
    </div>
  )
}
