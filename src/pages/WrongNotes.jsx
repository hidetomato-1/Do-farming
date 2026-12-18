import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'

export default function WrongNotes() {
  return (
    <div className="page">
      <PageHeader eyebrow="오답 노트" title="틀린 문제 모아 보기" desc="퀴즈에서 틀린 문제가 여기에 쌓여요. 다시 풀어서 맞히면 노트에서 빠져요." />
      <section className="card empty">
        <span className="empty-emoji">📒</span>
        <p>아직 틀린 문제가 없어요.</p>
      </section>
      <Soon step={5}>퀴즈와 함께 5단계에서 만들어요.</Soon>
    </div>
  )
}
