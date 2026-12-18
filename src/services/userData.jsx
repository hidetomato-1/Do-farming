// ─────────────────────────────────────────────
// 내 코인·기록 데이터
// 화면에서는 const { data, award } = useUserData() 만 쓰면 돼요.
// - Google 로그인: Firestore와 실시간 연결 (휴대폰에서 받은 코인이 노트북에도 바로 보여요)
// - 체험 모드: 이 기기에만 저장
// ─────────────────────────────────────────────
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './auth.jsx'
import { awardCoins, EMPTY_USER_DATA, setFocusState, subscribeUserDoc } from './db.js'

const UserDataContext = createContext(null)
const DEMO_DATA_KEY = 'dofarming.demoData'

function loadDemo() {
  try {
    return { ...EMPTY_USER_DATA, ...JSON.parse(localStorage.getItem(DEMO_DATA_KEY)) }
  } catch {
    return EMPTY_USER_DATA
  }
}

export function UserDataProvider({ children }) {
  const { user } = useAuth()
  const [data, setData] = useState(EMPTY_USER_DATA)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(false)
    if (!user) return
    if (user.isDemo) {
      setData(loadDemo())
      setReady(true)
      return
    }
    return subscribeUserDoc(
      user.uid,
      (d) => {
        if (d) setData(d)
        setReady(true)
      },
      (e) => {
        console.error(e)
        setReady(true)
      }
    )
  }, [user])

  const saveDemo = (updater) => {
    setData((prev) => {
      const next = updater(prev)
      localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(next))
      return next
    })
  }

  /** 코인 받기 (3·6단계에서 사용) */
  const award = async (amount, reason, statsChange = {}) => {
    if (user.isDemo) {
      saveDemo((prev) => {
        const stats = { ...prev.stats }
        for (const [k, v] of Object.entries(statsChange)) stats[k] = (stats[k] || 0) + v
        return { ...prev, coins: prev.coins + amount, totalEarned: prev.totalEarned + amount, stats }
      })
      return
    }
    await awardCoins(user.uid, amount, reason, statsChange)
  }

  /** 집중 상태 저장 (3단계에서 사용) */
  const updateFocus = async (focus) => {
    if (user.isDemo) return saveDemo((prev) => ({ ...prev, focus }))
    await setFocusState(user.uid, focus)
  }

  return <UserDataContext.Provider value={{ data, ready, award, updateFocus }}>{children}</UserDataContext.Provider>
}

export function useUserData() {
  return useContext(UserDataContext)
}
