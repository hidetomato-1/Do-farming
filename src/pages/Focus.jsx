import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import { COIN_RULES, FOCUS_PRESETS } from '../lib/rules.js'

export default function Focus() {
  return (
    <div className="page">
      <PageHeader eyebrow="집중 시간" title="지금부터 공부" desc="정한 시간 동안 숏폼을 참으면 마인 코인을 받아요. 중간에 포기하면 코인은 없어요." />

      <section className="card center">
        <p className="label">얼마나 집중할까요?</p>
        <div className="chips">
          {FOCUS_PRESETS.map((m) => (
            <button key={m} className={`chip ${m === 25 ? 'active' : ''}`} disabled>{m}분</button>
          ))}
          <button className="chip" disabled>직접 입력</button>
        </div>

        <div className="timer-ring">
          <svg viewBox="0 0 200 200">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#d678be" />
                <stop offset="1" stopColor="#ffc9e3" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="86" className="ring-bg" />
            <circle cx="100" cy="100" r="86" className="ring-fg" stroke="url(#ringGrad)" strokeDasharray="540" strokeDashoffset="0" />
          </svg>
          <div className="timer-text">
            <strong>25:00</strong>
            <span>성공하면 +{25 / COIN_RULES.focusMinutesPerCoin}코인</span>
          </div>
        </div>

        <button className="btn btn-primary btn-lg" disabled>집중 시작</button>
      </section>

      <Soon step={3}>타이머, 포기하기, 코인 받기가 3단계에서 실제로 동작해요.</Soon>
    </div>
  )
}
