import { NavLink, Outlet, Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import CoinBadge from './Coin.jsx'
import Logo from './Logo.jsx'
import { useUserData } from '../services/userData.jsx'

const NAV = [
  { to: '/', label: '홈', icon: 'home', end: true },
  { to: '/focus', label: '집중', icon: 'focus' },
  { to: '/quiz', label: '퀴즈', icon: 'quiz' },
  { to: '/impulse', label: '구매 체크', icon: 'impulse' },
  { to: '/records', label: '기록', icon: 'records' },
]

export default function Layout() {
  const { data } = useUserData()
  const coins = data.coins

  return (
    <div className="app-shell">
      {/* 노트북·컴퓨터: 왼쪽 메뉴 */}
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo"><Logo /></Link>
        <nav className="sidebar-nav">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="side-link">
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
          <NavLink to="/wrong-notes" className="side-link">
            <Icon name="note" />
            <span>오답 노트</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <CoinBadge amount={coins} />
          <NavLink to="/settings" className="side-link">
            <Icon name="settings" />
            <span>설정</span>
          </NavLink>
        </div>
      </aside>

      {/* 휴대폰: 위쪽 바 */}
      <header className="topbar">
        <Link to="/"><Logo size={28} /></Link>
        <div className="topbar-right">
          <CoinBadge amount={coins} />
          <NavLink to="/settings" className="icon-btn" aria-label="설정">
            <Icon name="settings" />
          </NavLink>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      {/* 휴대폰: 아래쪽 탭바 */}
      <nav className="tabbar">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className="tab-link">
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
