// ─────────────────────────────────────────────
// 데이터베이스(Firestore) 담당
//
// 저장 구조 (사람 한 명 = 문서 하나):
//   users/{내 uid}
//     name, email, photoURL, createdAt
//     coins                      ← 마인 코인 합계
//     stats { focusSuccess, focusMinutes, impulseSkipped, savedMoney, quizSolved }
//     focus { active, startedAt, endsAt, minutes }
//                                ← 지금 집중 중인지. 나중에 크롬 확장 프로그램이
//                                  이 값만 보고 릴스·쇼츠를 차단하면 돼요.
//   users/{내 uid}/coinLog/{자동 id}   ← 코인을 언제, 왜 받았는지 기록
//   (3·5·6단계에서 focusSessions, wrongNotes, purchases가 추가돼요)
// ─────────────────────────────────────────────
import { collection, doc, getDoc, increment, onSnapshot, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore'
import { db } from './firebase.js'

export const EMPTY_STATS = {
  focusSuccess: 0,
  focusMinutes: 0,
  impulseSkipped: 0,
  savedMoney: 0,
  quizSolved: 0,
}

export const EMPTY_USER_DATA = {
  coins: 0,
  stats: EMPTY_STATS,
  focus: { active: false, startedAt: null, endsAt: null, minutes: 0 },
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
 * (확장 프로그램이 붙어도 같은 규칙을 쓰도록)
 * @param amount  줄 코인 수
 * @param reason  'focus' | 'impulse' | ... 왜 받았는지
 * @param statsChange  예: { focusSuccess: 1, focusMinutes: 25 }  (더할 숫자)
 */
export async function awardCoins(uid, amount, reason, statsChange = {}) {
  const batch = writeBatch(db)
  const userRef = doc(db, 'users', uid)
  const update = { coins: increment(amount) }
  for (const [key, value] of Object.entries(statsChange)) update[`stats.${key}`] = increment(value)
  batch.update(userRef, update)
  batch.set(doc(collection(userRef, 'coinLog')), { amount, reason, at: serverTimestamp() })
  await batch.commit()
}

/** 지금 집중 중인지 저장 (3단계에서 사용, 확장 프로그램이 읽는 값) */
export async function setFocusState(uid, focus) {
  await setDoc(doc(db, 'users', uid), { focus }, { merge: true })
}
