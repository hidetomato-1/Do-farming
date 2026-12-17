// ─────────────────────────────────────────────
// 로그인 상태 관리
// 1단계: 진짜 로그인 대신 "체험 모드"로 화면만 둘러봐요.
// 2단계: 이 파일 안쪽만 Firebase Google 로그인으로 바꿀 거예요.
//        다른 화면들은 useAuth()만 쓰기 때문에 고칠 필요가 없어요.
// ─────────────────────────────────────────────
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)
const DEMO_KEY = 'dofarming.demoUser'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(DEMO_KEY)
    return saved ? JSON.parse(saved) : null
  })

  const signIn = async () => {
    const demo = { uid: 'demo', name: '체험 사용자', photoURL: null, isDemo: true }
    localStorage.setItem(DEMO_KEY, JSON.stringify(demo))
    setUser(demo)
  }

  const signOut = async () => {
    localStorage.removeItem(DEMO_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
