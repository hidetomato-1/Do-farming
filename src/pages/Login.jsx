import { useAuth } from '../services/auth.jsx'
import Logo from '../components/Logo.jsx'
import PathView from '../components/PathView.jsx'
import { CoinIcon } from '../components/Coin.jsx'

export default function Login() {
  const { signIn, error, isDemoMode } = useAuth()
  const inApp = detectInAppBrowser()

  return (
    <div className="login">
      <header className="login-top"><Logo size={34} /></header>

      <div className="login-grid">
        <div className="login-card">
          <h1 className="login-headline display">
            더 이상 <span className="grad-text">도파민 중독</span>으로
            <br />
            일정을 미루지 마세요!
          </h1>
          <p className="login-sub">도파밍이 당신의 자제력을 키워드립니다!</p>

          <ul className="login-points">
            <li><span>✋</span>숏폼 보고 싶을 때 1분만 참기</li>
            <li><span>⏱️</span>정한 시간 동안 집중하면 코인</li>
            <li><span>🛒</span>사기 전에 10초만 멈춰 보기</li>
            <li><span>🌱</span>참을수록 내 길에 식물이 자라요</li>
          </ul>

          {inApp && !isDemoMode ? (
            <div className="notice">
              <strong>{inApp} 안에서는 Google 로그인이 안 돼요</strong>
              <p>오른쪽 위(또는 아래) 메뉴에서 <b>다른 브라우저로 열기</b>를 눌러 Chrome이나 Safari로 열어 주세요.</p>
              {inApp === '카카오톡' && (
                <a className="btn btn-primary btn-block" href={`kakaotalk://web/openExternal?url=${encodeURIComponent(location.href)}`}>
                  기본 브라우저로 열기
                </a>
              )}
            </div>
          ) : (
            <button className="btn btn-google btn-lg btn-block" onClick={signIn}>
              <GoogleMark />
              Google로 시작하기
            </button>
          )}
          {error && <p className="error-text" role="alert">{error}</p>}
          {isDemoMode && <p className="fine">지금은 체험 모드예요. Firebase를 연결하면 진짜 Google 로그인이 켜져요.</p>}
        </div>

        <div className="login-art" aria-hidden="true">
          <div className="login-art-card">
            <div className="login-art-head">
              <span>튤립 꽃길</span>
              <span className="level-pill">Lv.4<span>/10</span></span>
            </div>
            <PathView coinsInPath={52} level={4} plantKind="tulip" />
          </div>
          <span className="float-coin c1"><CoinIcon size={44} /></span>
          <span className="float-coin c2">🌱</span>
          <span className="float-coin c3">✨</span>
        </div>
      </div>
    </div>
  )
}

// 카카오톡·인스타그램 같은 앱 안의 브라우저에서는 Google이 로그인을 막아요
function detectInAppBrowser() {
  const ua = navigator.userAgent || ''
  if (/KAKAOTALK/i.test(ua)) return '카카오톡'
  if (/Instagram/i.test(ua)) return '인스타그램'
  if (/FBAN|FBAV/i.test(ua)) return '페이스북'
  if (/NAVER\(inapp/i.test(ua)) return '네이버 앱'
  if (/Line\//i.test(ua)) return '라인'
  if (/everytimeApp/i.test(ua)) return '에브리타임'
  return null
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}
