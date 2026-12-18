import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import Icon from '../components/Icon.jsx'
import { COIN_RULES, MAX_DAILY_GOALS } from '../lib/rules.js'

export default function Goals() {
  return (
    <div className="page">
      <PageHeader emoji="🎯" eyebrow="오늘의 목표" title="오늘은 뭘 해낼까?" desc={`하루를 시작할 때 목표를 적고, 해내면 체크해요. 목표 하나에 ${COIN_RULES.goal.coins}코인 (하루 ${MAX_DAILY_GOALS}개까지).`} />

      <section className="card">
        <div className="goal-input">
          <input placeholder="예: 저녁 먹고 릴스 안 보기" disabled />
          <button className="btn btn-primary btn-icon" disabled aria-label="추가"><Icon name="plus" /></button>
        </div>
        <ul className="goal-list">
          {['아침에 유튜브 대신 산책하기', '자기 전 30분 휴대폰 멀리 두기'].map((g, i) => (
            <li key={g} className={i === 0 ? 'done' : ''}>
              <span className="check">{i === 0 && <Icon name="check" size={16} />}</span>
              <span>{g}</span>
              {i === 0 && <span className="reward">+{COIN_RULES.goal.coins}</span>}
            </li>
          ))}
        </ul>
        <p className="fine">↑ 예시 모습이에요</p>
      </section>

      <Soon step={6}>목표 적기, 체크하기, 코인 받기가 6단계에서 동작해요.</Soon>
    </div>
  )
}
