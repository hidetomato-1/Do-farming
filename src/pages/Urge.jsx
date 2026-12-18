import PageHeader from '../components/PageHeader.jsx'
import Soon from '../components/Soon.jsx'
import PathView from '../components/PathView.jsx'
import { COIN_RULES, getProgress, URGE_SECONDS } from '../lib/rules.js'
import { useUserData } from '../services/userData.jsx'

export default function Urge() {
  const { data } = useUserData()
  const p = getProgress(data.totalEarned)

  return (
    <div className="page">
      <PageHeader emoji="✋" eyebrow="숏폼 참기" title="1분만 참아 보자" desc={`끝까지 참으면 ${COIN_RULES.urge.coins}코인! (하루 ${COIN_RULES.urge.dailyMax}번까지)`} />

      <section className="card urge-card">
        <p className="urge-line">지금 참으면 <span className="grad-text">식물이 하나 더</span> 자라요 🌱</p>
        <div className="urge-body">
          <div className="timer-ring small">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="86" className="ring-bg" />
              <circle cx="100" cy="100" r="86" className="ring-fg" strokeDasharray="540" strokeDashoffset="0" />
            </svg>
            <div className="timer-text">
              <strong>{String(Math.floor(URGE_SECONDS / 60)).padStart(2, '0')}:{String(URGE_SECONDS % 60).padStart(2, '0')}</strong>
              <span>참는 중</span>
            </div>
          </div>
          <PathView compact coinsInPath={p.coinsInPath} level={p.level} plantKind={p.path.plant} themeId={data.activeTheme} />
        </div>
        <button className="btn btn-primary btn-lg" disabled>참기 시작</button>
      </section>

      <Soon step={4}>1분 타이머와 코인 받기가 바로 다음 4단계에서 동작해요.</Soon>
    </div>
  )
}
