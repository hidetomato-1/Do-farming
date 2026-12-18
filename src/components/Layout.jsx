import { NavLink, Outlet, Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import CoinBadge from './Coin.jsx'
import Logo from './Logo.jsx'
import { useUserData } from '../services/userData.jsx'

// 휴대폰 아래쪽 탭 5개
const TABS = [
  { to: '/', label: '홈', icon: 'home', end: true },
  { to: '/goals', label: '목표', icon: 'goal' },
  { to: '/urge', label: '참기', icon: 'urge' },
  { to: '/impulse', label: '구매', icon: 'impulse' },
  { to: '/records', label: '기록', icon: 'records' },
]

// 컴퓨터 왼쪽 메뉴
const SIDE = [
  { to: '/', label: '홈', icon: 'home', end: true },
  { to: '/goals', label: '오늘의 목표', icon: 'goal' },
  { to: '/urge', label: '숏폼 참기', icon: 'urge' },
  { to: '/focus', label: '집중 시간', icon: 'focus' },
  { to: '/impulse', label: '충동구매 체크', icon: 'impulse' },
  { to: '/records', label: '기록', icon: 'records' },
  { to: '/shop', label: '상점', icon: 'shop', soon: true },
]

export default function Layout() {
  const { data } = useUserData()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="sidebar-logo"><Logo /></Link>
        <nav className="sidebar-nav">
          {SIDE.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="side-link">
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.soon && <span className="soon-dot">곧</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <CoinBadge amount={data.coins} />
          <NavLink to="/settings" className="side-link">
            <Icon name="settings" />
            <span>설정</span>
          </NavLink>
        </div>
      </aside>

      <header className="topbar">
        <Link to="/"><Logo size={30} /></Link>
        <div className="topbar-right">
          <CoinBadge amount={data.coins} />
          <NavLink to="/shop" className="icon-btn" aria-label="상점"><Icon name="shop" size={20} /></NavLink>
          <NavLink to="/settings" className="icon-btn" aria-label="설정"><Icon name="settings" size={20} /></NavLink>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <nav className="tabbar">
        {TABS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className="tab-link">
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
