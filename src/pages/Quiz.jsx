import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import Icon from '../components/Icon.jsx'

export default function Quiz() {
  return (
    <div className="page">
      <PageHeader eyebrow="숏폼 대신 퀴즈" title="릴스 대신 한 판만!" desc="숏폼이 보고 싶을 때 눌러 보세요. 경제 개념 퀴즈가 1~3문제 나와요." />

      <section className="card">
        <p className="eyebrow">문제 1 / 2 · 예시</p>
        <h2 className="quiz-q">용돈 1만 원으로 영화를 보느라 책을 못 샀다면, 영화의 <span className="grad-text">기회비용</span>은?</h2>
        <div className="options">
          {['영화표 가격 1만 원', '포기한 책', '영화관까지 간 시간', '팝콘 값'].map((o, i) => (
            <button key={o} className="option" disabled>
              <span className="option-num">{i + 1}</span>{o}
            </button>
          ))}
        </div>
      </section>

      <Link to="/wrong-notes" className="action">
        <span className="action-emoji">📒</span>
        <span className="action-text"><strong>오답 노트</strong><small>틀린 문제 다시 보기</small></span>
        <Icon name="arrow" />
      </Link>

      <Soon step={5}>경제 퀴즈 문제 모음과 채점, 오답 저장이 5단계에서 들어가요.</Soon>
    </div>
  )
}
