import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import { COIN_RULES, IMPULSE_WAIT_SECONDS } from '../lib/rules.js'

export default function Impulse() {
  return (
    <div className="page">
      <PageHeader eyebrow="충동구매 체크" title="사기 전에 10초만" desc={`사고 싶은 물건을 적고 ${IMPULSE_WAIT_SECONDS}초만 기다려 봐요. 결국 안 사면 ${COIN_RULES.impulseSkipCoins}코인을 받아요.`} />

      <section className="card form">
        <label className="field">
          <span>물건 이름</span>
          <input placeholder="예: 무선 이어폰" disabled />
        </label>
        <label className="field">
          <span>가격</span>
          <input placeholder="예: 39000" inputMode="numeric" disabled />
        </label>
        <label className="field">
          <span>왜 사려고 해?</span>
          <textarea rows="3" placeholder="진짜 필요한 걸까, 그냥 보고 싶어서일까?" disabled />
        </label>
        <div className="month-total">
          <span className="muted small">이번 달 지출 합계</span>
          <strong>0원</strong>
        </div>
        <button className="btn btn-primary btn-lg btn-block" disabled>{IMPULSE_WAIT_SECONDS}초 생각해 보기</button>
      </section>

      <Soon step={6}>10초 타이머, 지출 합계, 코인 받기가 6단계에서 동작해요.</Soon>
    </div>
  )
}
