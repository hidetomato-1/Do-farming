// ─────────────────────────────────────────────
// 데이터베이스(Firestore) 담당
//
// 저장 구조 (사람 한 명 = 문서 하나):
//   users/{내 uid}
//     name, email, photoURL, createdAt
//     totalEarned   ← 지금까지 모은 코인 (성장용, 절대 안 줄어요 → 식물·레벨)
//     coins         ← 지갑 코인 (쓰는 용, 나중에 상점에서 테마를 사면 여기서만 빠져요)
//     stats { focusSuccess, focusMinutes, urgeResisted, impulseSkipped, savedMoney, goalsDone }
//     daily { date, urge, impulse, goal }  ← 오늘 받은 횟수 (하루 최대치 확인용)
//     focus { active, startedAt, endsAt, minutes }
//                   ← 지금 집중 중인지. 크롬 확장 프로그램이 이 값을 보고 차단해요.
//     settings { blockLevel, targets }
//                   ← 설정 탭의 단속 강도·대상 앱 (확장 프로그램도 같이 읽어요)
//     ownedThemes [..], activeTheme  ← 상점에서 산 길 테마 / 지금 쓰는 테마
//   users/{내 uid}/coinLog/{자동 id}   ← 코인을 언제, 왜 받았는지 기록
//   (다음 단계에서 goals, focusSessions, purchases가 추가돼요)
// ─────────────────────────────────────────────
import { collection, doc, getDoc, increment, onSnapshot, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore'
import { db } from './firebase.js'

export const EMPTY_STATS = {
  focusSuccess: 0,
  focusMinutes: 0,
  urgeResisted: 0,
  impulseSkipped: 0,
  savedMoney: 0,
  goalsDone: 0,
}

export const EMPTY_USER_DATA = {
  totalEarned: 0,
  coins: 0,
  stats: EMPTY_STATS,
  daily: { date: '', urge: 0, impulse: 0, goal: 0 },
  focus: { active: false, startedAt: null, endsAt: null, minutes: 0 },
  settings: { blockLevel: 'normal', targets: ['instagram_reels', 'youtube_shorts'] },
  ownedThemes: ['meadow'],
  activeTheme: 'meadow',
}

/** 처음 로그인한 사람이면 내 문서를 만들고, 이미 있으면 이름·사진만 최신으로 바꿔요. */
export async function ensureUserDoc(user) {
  const ref = doc(db, 'users', user.uid)
  const profile = { name: user.name, email: user.email ?? null, photoURL: user.photoURL ?? null }
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, { ...profile, ...EMPTY_USER_DATA, createdAt: serverTimestamp() })
  } else {
    await setDoc(ref, profile, { merge: true })
  }
}

/** 내 문서가 바뀔 때마다(다른 기기에서 바뀌어도) callback이 불려요. */
export function subscribeUserDoc(uid, callback, onError) {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => callback(snap.exists() ? { ...EMPTY_USER_DATA, ...snap.data(), stats: { ...EMPTY_STATS, ...snap.data().stats } } : null),
    onError
  )
}

/**
 * 코인 주기 — 앱 전체에서 코인은 꼭 이 함수 하나로만 줘요.
 * 지갑 코인(coins)과 모은 코인(totalEarned)이 같이 늘어나요.
 * (확장 프로그램이 붙어도 같은 규칙을 쓰도록)
 * @param amount  줄 코인 수
 * @param reason  'urge' | 'focus' | 'impulse' | 'goal' 왜 받았는지
 * @param statsChange  예: { focusSuccess: 1, focusMinutes: 25 }  (더할 숫자)
 */
export async function awardCoins(uid, amount, reason, statsChange = {}) {
  const batch = writeBatch(db)
  const userRef = doc(db, 'users', uid)
  const update = { coins: increment(amount), totalEarned: increment(amount) }
  for (const [key, value] of Object.entries(statsChange)) update[`stats.${key}`] = increment(value)
  batch.update(userRef, update)
  batch.set(doc(collection(userRef, 'coinLog')), { amount, reason, at: serverTimestamp() })
  await batch.commit()
}

/** 지금 집중 중인지 저장 (3단계에서 사용, 확장 프로그램이 읽는 값) */
export async function setFocusState(uid, focus) {
  await setDoc(doc(db, 'users', uid), { focus }, { merge: true })
}
