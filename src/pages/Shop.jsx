import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { CoinIcon } from '../components/Coin.jsx'
import { THEMES } from '../lib/rules.js'
import { useUserData } from '../services/userData.jsx'

export default function Shop() {
  const { data } = useUserData()
  return (
    <div className="page wide">
      <PageHeader emoji="🛍️" eyebrow="상점 · 곧 열려요" title="새로운 길 테마" desc="모은 코인으로 내가 가는 길의 풍경을 바꿀 수 있어요. 코인을 써도 식물과 레벨은 줄지 않아요." />
      <div className="theme-grid">
        {THEMES.map((t) => {
          const owned = data.ownedThemes.includes(t.id)
          return (
            <div key={t.id} className={`theme-card ${owned ? 'owned' : ''}`}>
              <div className="theme-preview" style={{ background: `linear-gradient(180deg, ${t.colors.sky}, ${t.colors.ground})` }}>
                <span>{t.emoji}</span>
              </div>
              <div className="theme-info">
                <strong>{t.name}</strong>
                {owned ? (
                  <span className="owned-tag"><Icon name="check" size={14} /> 내 테마</span>
                ) : (
                  <span className="price"><CoinIcon size={16} /> {t.price}</span>
                )}
              </div>
              {!owned && <span className="lock"><Icon name="lock" size={16} /></span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
