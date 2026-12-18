import { Link } from 'react-router-dom'
import PathView from '../components/PathView.jsx'
import Icon from '../components/Icon.jsx'
import Badge from '../components/Badge.jsx'
import { CoinIcon } from '../components/Coin.jsx'
import { getProgress, GROWTH } from '../lib/rules.js'
import { useAuth } from '../services/auth.jsx'
import { useUserData } from '../services/userData.jsx'

export default function Home() {
  const { user } = useAuth()
  const { data } = useUserData()
  const stats = data.stats
  const p = getProgress(data.coins)

  return (
    <div className="home">
      <section className="home-hello">
        <div className="page-header-glow" aria-hidden="true" />
        <Badge>오늘도 한 걸음</Badge>
        <h1 className="display">{user?.name}님의<br /><span className="grad-text">내가 가는 길</span></h1>
      </section>

      <div className="home-grid">
        {/* 왼쪽(휴대폰에선 위): 길 */}
        <section className="card path-card">
          <div className="path-head">
            <div>
              <p className="muted small">{p.pathNumber + 1}번째 길</p>
              <h2>{p.path.name}</h2>
            </div>
            <div className="level-pill">Lv.{p.level}<span>/{GROWTH.levelsPerPath}</span></div>
          </div>
          <PathView coinsInPath={p.coinsInPath} level={p.level} plantKind={p.path.plant} />
          <div className="level-progress">
            <div className="bar"><span style={{ width: `${(p.coinsInLevel / GROWTH.coinsPerLevel) * 100}%` }} /></div>
            <p className="small muted">
              다음 레벨까지 <CoinIcon size={14} /> <strong className="text">{p.coinsToNextLevel}</strong>코인 · 지금까지 식물 {p.coinsInPath}그루
            </p>
          </div>
        </section>

        {/* 오른쪽(휴대폰에선 아래): 행동 버튼 + 성공한 목표 */}
        <div className="home-side">
          <section className="actions">
            <Link to="/focus" className="action action-main">
              <span className="action-num">01</span>
              <span className="action-text">
                <strong>지금부터 공부</strong>
                <small>숏폼 참고 집중하면 코인</small>
              </span>
              <Icon name="arrow" />
            </Link>
            <Link to="/quiz" className="action">
              <span className="action-num">02</span>
              <span className="action-text">
                <strong>숏폼 대신 퀴즈</strong>
                <small>보고 싶을 때 한 판만</small>
              </span>
              <Icon name="arrow" />
            </Link>
            <Link to="/impulse" className="action">
              <span className="action-num">03</span>
              <span className="action-text">
                <strong>충동구매 체크</strong>
                <small>사기 전에 10초만</small>
              </span>
              <Icon name="arrow" />
            </Link>
          </section>

          <section className="goals">
            <h2 className="card-title">지금까지 성공한 목표</h2>
            <div className="stats">
              <Stat label="집중 성공" value={stats.focusSuccess} unit="번" />
              <Stat label="집중한 시간" value={stats.focusMinutes} unit="분" />
              <Stat label="참은 구매" value={stats.impulseSkipped} unit="번" />
              <Stat label="아낀 돈" value={stats.savedMoney.toLocaleString()} unit="원" />
            </div>
            {data.coins === 0 && (
              <p className="fine">아직 첫걸음 전이에요. "지금부터 공부"로 첫 코인을 모아 보세요! 🌱</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, unit }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}<small>{unit}</small></span>
    </div>
  )
}
