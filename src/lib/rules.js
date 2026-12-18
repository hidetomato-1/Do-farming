// ─────────────────────────────────────────────
// 도파밍 규칙 모음
// 코인·레벨 규칙을 바꾸고 싶으면 이 파일의 숫자만 고치면 돼요.
// ─────────────────────────────────────────────

export const COIN_RULES = {
  focusMinutesPerCoin: 5, // 집중 5분마다 1코인
  impulseSkipCoins: 3, // 충동구매를 참으면 3코인
  quizCoins: 0, // 퀴즈는 코인 없음 (퀴즈만 풀어서 코인 모으기 방지)
}

export const FOCUS_PRESETS = [15, 25, 50] // 집중 시간 빠른 선택(분)
export const IMPULSE_WAIT_SECONDS = 10 // 충동구매 대기 시간(초)

export const GROWTH = {
  coinsPerLevel: 10, // 10코인마다 1레벨
  levelsPerPath: 10, // 10레벨을 채우면 새 길
}

// 길 이름과 식물 종류. 다 걸으면 다음 길로 넘어가요(마지막 길 다음엔 처음부터 반복).
export const PATHS = [
  { name: '새싹 오솔길', plant: 'sprout' },
  { name: '꽃길', plant: 'flower' },
  { name: '라벤더 언덕', plant: 'lavender' },
  { name: '벚꽃 산책로', plant: 'blossom' },
  { name: '별빛 숲길', plant: 'tree' },
]

/** 총 코인으로 지금 몇 번째 길, 몇 레벨인지 계산해요. */
export function getProgress(totalCoins = 0) {
  const coins = Math.max(0, Math.floor(totalCoins))
  const perPath = GROWTH.coinsPerLevel * GROWTH.levelsPerPath
  const pathNumber = Math.floor(coins / perPath) // 0부터 시작
  const coinsInPath = coins % perPath
  const level = Math.floor(coinsInPath / GROWTH.coinsPerLevel) + 1 // 1~10
  const coinsInLevel = coinsInPath % GROWTH.coinsPerLevel
  return {
    pathNumber,
    path: PATHS[pathNumber % PATHS.length],
    coinsInPath, // 지금 길에 자란 식물 수
    level,
    coinsInLevel,
    coinsToNextLevel: GROWTH.coinsPerLevel - coinsInLevel,
  }
}
