import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { useAuth } from '../services/auth.jsx'

export default function Settings() {
  const { user, signOut } = useAuth()
  const [installEvent, setInstallEvent] = useState(null)

  // 크롬/엣지/안드로이드에서는 버튼 한 번으로 설치 창을 띄울 수 있어요
  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault()
      setInstallEvent(e)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const install = async () => {
    installEvent.prompt()
    await installEvent.userChoice
    setInstallEvent(null)
  }

  return (
    <div className="page">
      <PageHeader eyebrow="설정" title="내 정보" />

      <section className="card profile">
        {user?.photoURL ? (
          <img className="avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer" />
        ) : (
          <div className="avatar">{user?.name?.[0] ?? '?'}</div>
        )}
        <div>
          <strong>{user?.name}</strong>
          <p className="muted small">
            {user?.isDemo ? '체험 모드 · 기록이 이 기기에만 저장돼요' : `${user?.email} · 모든 기기에서 같은 기록이 보여요`}
          </p>
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">앱으로 설치하기</h2>
        {installEvent ? (
          <button className="btn btn-primary btn-block" onClick={install}>
            <Icon name="download" size={18} /> 이 기기에 설치
          </button>
        ) : (
          <p className="muted small">이미 설치했거나, 이 브라우저는 아래 방법으로 설치해요.</p>
        )}
        <ul className="install-list">
          <li><strong>아이폰 (Safari)</strong> 아래 공유 버튼 <b>⬆︎</b> → <b>홈 화면에 추가</b></li>
          <li><strong>안드로이드 (Chrome)</strong> 오른쪽 위 <b>⋮</b> → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b></li>
          <li><strong>노트북·컴퓨터 (Chrome·Edge)</strong> 주소창 오른쪽 끝의 <b>설치 아이콘</b> 클릭</li>
        </ul>
      </section>

      <button className="btn btn-ghost btn-block" onClick={signOut}>
        <Icon name="logout" size={18} /> 로그아웃
      </button>
    </div>
  )
}
