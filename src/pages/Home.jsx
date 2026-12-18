import { Link } from 'react-router-dom'
import PathView from '../components/PathView.jsx'
import Icon from '../components/Icon.jsx'
import Badge from '../components/Badge.jsx'
import { CoinIcon } from '../components/Coin.jsx'
import { getProgress, LEVELS_PER_PATH } from '../lib/rules.js'
import { useAuth } from '../services/auth.jsx'
import { useUserData } from '../services/userData.jsx'

export default function Home() {
  const { user } = useAuth()
  const { data } = useUserData()
  const stats = data.stats
  const p = getProgress(data.totalEarned)

  return (
    <div className="home">
      <section className="home-hello">
        <Badge emoji="🌱">오늘도 한 걸음</Badge>
        <h1 className="display">{user?.name}님의 <span className="grad-text">길</span></h1>
      </section>

      <div className="home-grid">
        <section className="card path-card">
          <div className="path-head">
            <div>
              <p className="path-sub">{p.pathNumber + 1}번째 길</p>
              <h2>{p.path.name}</h2>
            </div>
            <div className="level-pill">Lv.{p.level}<span>/{LEVELS_PER_PATH}</span></div>
          </div>
          <PathView coinsInPath={p.coinsInPath} level={p.level} plantKind={p.path.plant} themeId={data.activeTheme} />
          <div className="xp">
            <div className="xp-bar"><span style={{ width: `${(p.coinsInLevel / p.levelCost) * 100}%` }} /></div>
            <p>
              다음 레벨까지 <CoinIcon size={16} /> <strong>{p.coinsToNextLevel}</strong> · 식물 {p.coinsInPath}그루
            </p>
          </div>
        </section>

        <div className="home-side">
          <Link to="/urge" className="big-btn">
            <span className="big-btn-emoji">✋</span>
            <span className="big-btn-text">
              <strong>숏폼 참기</strong>
              <small>보고 싶을 때 눌러요 · 1분만 참아 보자</small>
            </span>
            <Icon name="arrow" />
          </Link>
          <Link to="/focus" className="action">
            <span className="action-emoji">⏱️</span>
            <span className="action-text">
              <strong>지금부터 집중</strong>
              <small>정한 시간 동안 숏폼 참기</small>
            </span>
            <Icon name="arrow" />
          </Link>

          <section className="card">
            <div className="card-head">
              <h2 className="card-title">오늘의 목표</h2>
              <Link to="/goals" className="text-link">적으러 가기</Link>
            </div>
            <div className="empty-row">
              <span>🎯</span>
              <p>아직 오늘의 목표가 없어요. 오늘 하나만 정해 볼까요?</p>
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">지금까지 성공한 것</h2>
            <div className="stats">
              <Stat emoji="🎯" label="달성한 목표" value={stats.goalsDone} unit="개" />
              <Stat emoji="✋" label="참은 숏폼" value={stats.urgeResisted} unit="번" />
              <Stat emoji="⏱️" label="집중한 시간" value={stats.focusMinutes} unit="분" />
              <Stat emoji="💸" label="아낀 돈" value={stats.savedMoney.toLocaleString()} unit="원" />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function Stat({ emoji, label, value, unit }) {
  return (
    <div className="stat">
      <span className="stat-emoji">{emoji}</span>
      <span className="stat-value">{value}<small>{unit}</small></span>
      <span className="stat-label">{label}</span>
    </div>
  )
}
