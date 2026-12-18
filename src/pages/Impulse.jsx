import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import { COIN_RULES, IMPULSE_QUESTIONS, IMPULSE_WAIT_SECONDS } from '../lib/rules.js'

export default function Impulse() {
  return (
    <div className="page">
      <PageHeader emoji="🛒" eyebrow="충동구매 체크" title="사기 전에 10초만" desc={`사고 싶은 물건을 적고 ${IMPULSE_WAIT_SECONDS}초만 기다려 봐요. 결국 안 사면 ${COIN_RULES.impulse.coins}코인!`} />

      <section className="card form">
        <div className="field-row">
          <label className="field">
            <span>물건 이름</span>
            <input placeholder="예: 무선 이어폰" disabled />
          </label>
          <label className="field">
            <span>가격</span>
            <input placeholder="39000" inputMode="numeric" disabled />
          </label>
        </div>
        <div className="question-bubble">
          <span className="q-mark">?</span>
          <strong>{IMPULSE_QUESTIONS[1]}</strong>
          <small>질문은 매번 랜덤으로 바뀌어요</small>
        </div>
        <label className="field">
          <span>내 생각</span>
          <textarea rows="3" placeholder="솔직하게 적어 보기" disabled />
        </label>
        <div className="month-total">
          <span>이번 달 지출 합계</span>
          <strong>0원</strong>
        </div>
        <button className="btn btn-primary btn-lg btn-block" disabled>{IMPULSE_WAIT_SECONDS}초 생각해 보기</button>
      </section>

      <Soon step={7}>10초 타이머, 랜덤 질문, 지출 합계, 코인 받기가 7단계에서 동작해요.</Soon>
    </div>
  )
}
