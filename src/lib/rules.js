// ─────────────────────────────────────────────
// 도파밍 규칙 모음
// 코인·레벨·테마 규칙을 바꾸고 싶으면 이 파일의 숫자만 고치면 돼요.
// 코인은 "끝까지 참았을 때만" 줘요. 현금으로 바꿀 수 없는 앱 안 포인트예요.
// ─────────────────────────────────────────────

/** 행동별 코인과 하루 최대치 */
export const COIN_RULES = {
  urge: { coins: 1, dailyMax: 10 }, // 숏폼 참기 1분 성공
  focus: { perMinutes: 5, coins: 1, maxMinutes: 120 }, // 집중 5분마다 1코인 (한 번에 최대 2시간)
  impulse: { coins: 3, dailyMax: 5 }, // 충동구매 참기 (하루 5번까지)
  goal: { coins: 2, dailyMax: 3 }, // 오늘의 목표 달성 (하루 3개까지)
}

export const URGE_SECONDS = 60 // 숏폼 참기 타이머 (1분)
export const IMPULSE_WAIT_SECONDS = 10 // 충동구매 대기 시간
export const FOCUS_PRESETS = [15, 25, 50] // 집중 시간 빠른 선택(분)
export const MAX_DAILY_GOALS = 3

/** 충동구매 때 랜덤으로 하나 나오는 질문 */
export const IMPULSE_QUESTIONS = [
  '왜 사려고 해?',
  '일주일 뒤에도 갖고 싶을까?',
  '비슷한 걸 이미 갖고 있지 않아?',
  '이 돈이면 다른 걸 뭘 할 수 있을까?',
  '광고나 영상 보고 갑자기 생긴 마음 아니야?',
  '없으면 정말 불편해?',
  '한 달에 몇 번이나 쓸 것 같아?',
]

/** 레벨: Lv.1→2에 10코인, 그다음부터 레벨마다 2코인씩 더 필요 (10, 12, ..., 28) */
export const LEVELS_PER_PATH = 10
export const levelCost = (level) => 10 + (level - 1) * 2
export const COINS_PER_PATH = Array.from({ length: LEVELS_PER_PATH }, (_, i) => levelCost(i + 1)).reduce((a, b) => a + b, 0) // 190

/** 무료로 걷게 되는 길 순서 (10레벨을 채우면 다음 길로) */
export const PATHS = [
  { name: '새싹 오솔길', plant: 'sprout' },
  { name: '튤립 꽃길', plant: 'tulip' },
  { name: '해바라기 언덕', plant: 'sunflower' },
  { name: '벚꽃 산책로', plant: 'blossom' },
  { name: '사과나무 숲길', plant: 'tree' },
]

/**
 * 길 테마 (나중에 상점에서 코인으로 구매)
 * colors: 길 그림의 바탕·길 색. 상점 화면이 생기면 이 목록을 그대로 보여 주면 돼요.
 */
export const THEMES = [
  { id: 'meadow', name: '들판', emoji: '🌼', price: 0, colors: { sky: '#fff1e6', ground: '#e8f7d9', road: '#ffe2c7' } },
  { id: 'ocean', name: '바닷속', emoji: '🐠', price: 200, colors: { sky: '#e3f6ff', ground: '#c9ecf7', road: '#fff2d6' } },
  { id: 'desert', name: '사막', emoji: '🌵', price: 200, colors: { sky: '#fff4dc', ground: '#ffe6b8', road: '#fff6e8' } },
  { id: 'mountain', name: '산악지대', emoji: '⛰️', price: 300, colors: { sky: '#eef4ff', ground: '#dfeedd', road: '#f2e6da' } },
  { id: 'glacier', name: '빙하', emoji: '🧊', price: 300, colors: { sky: '#f0fbff', ground: '#e2f3fb', road: '#ffffff' } },
  { id: 'space', name: '우주', emoji: '🪐', price: 500, colors: { sky: '#2b2350', ground: '#3b2f6b', road: '#ffd6e8' } },
]
export const getTheme = (id) => THEMES.find((t) => t.id === id) || THEMES[0]

/** 모은 코인(성장용)으로 지금 몇 번째 길, 몇 레벨인지 계산해요. */
export function getProgress(totalEarned = 0) {
  const total = Math.max(0, Math.floor(totalEarned))
  const pathNumber = Math.floor(total / COINS_PER_PATH) // 0부터
  const coinsInPath = total % COINS_PER_PATH // 지금 길에 자란 식물 수
  let level = 1
  let left = coinsInPath
  while (level < LEVELS_PER_PATH && left >= levelCost(level)) {
    left -= levelCost(level)
    level++
  }
  const cost = levelCost(level)
  return {
    pathNumber,
    path: PATHS[pathNumber % PATHS.length],
    coinsInPath,
    level,
    coinsInLevel: left,
    levelCost: cost,
    coinsToNextLevel: cost - left,
  }
}

/** 레벨 k(1~10)가 끝나는 지점의 누적 코인 (길 그림의 깃발 위치용) */
export function levelEndCoins(k) {
  let sum = 0
  for (let i = 1; i <= k; i++) sum += levelCost(i)
  return sum
}

/** 오늘 날짜 문자열 (하루 최대치·오늘의 목표용) */
export const todayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
