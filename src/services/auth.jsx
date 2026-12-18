// ─────────────────────────────────────────────
// 로그인 상태 관리
// - Firebase 설정값이 있으면: Google 로그인
// - 없으면: 체험 모드 (기록은 이 기기에만 잠깐 저장)
// 다른 화면들은 useAuth()만 쓰면 돼요.
// ─────────────────────────────────────────────
import { createContext, useContext, useEffect, useState } from 'react'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut as fbSignOut } from 'firebase/auth'
import { auth, isFirebaseReady } from './firebase.js'
import { ensureUserDoc } from './db.js'

const AuthContext = createContext(null)
const DEMO_KEY = 'dofarming.demoUser'

const ERROR_TEXT = {
  'auth/unauthorized-domain': '이 사이트 주소가 Firebase에 등록되지 않았어요. (Authentication → 설정 → 승인된 도메인)',
  'auth/popup-blocked': '로그인 창이 막혔어요. 브라우저의 팝업 차단을 풀고 다시 눌러 주세요.',
  'auth/network-request-failed': '인터넷 연결을 확인해 주세요.',
  'auth/operation-not-allowed': 'Firebase에서 Google 로그인이 아직 꺼져 있어요.',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (isFirebaseReady) return null
    const saved = localStorage.getItem(DEMO_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(isFirebaseReady)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isFirebaseReady) return
    // 로그인 상태가 바뀔 때마다 불려요 (앱을 다시 열어도 로그인이 유지돼요)
    return onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null)
        setLoading(false)
        return
      }
      const u = {
        uid: fbUser.uid,
        name: fbUser.displayName || '도파머',
        email: fbUser.email,
        photoURL: fbUser.photoURL,
        isDemo: false,
      }
      try {
        await ensureUserDoc(u)
      } catch (e) {
        console.error(e)
        setError('데이터베이스에 연결하지 못했어요. Firestore가 만들어졌는지, 보안 규칙이 게시됐는지 확인해 주세요.')
      }
      setUser(u)
      setLoading(false)
    })
  }, [])

  const signIn = async () => {
    setError('')
    if (!isFirebaseReady) {
      const demo = { uid: 'demo', name: '체험 사용자', email: null, photoURL: null, isDemo: true }
      localStorage.setItem(DEMO_KEY, JSON.stringify(demo))
      setUser(demo)
      return
    }
    try {
      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })
      await signInWithPopup(auth, provider)
    } catch (e) {
      if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return
      console.error(e)
      setError(ERROR_TEXT[e.code] || `로그인에 실패했어요. (${e.code || e.message})`)
    }
  }

  const signOut = async () => {
    if (user?.isDemo) {
      localStorage.removeItem(DEMO_KEY)
      setUser(null)
      return
    }
    await fbSignOut(auth)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, signIn, signOut, isDemoMode: !isFirebaseReady }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
