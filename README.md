# 도파밍 Do:farming 🌱

> 더 이상 도파민 중독으로 일정을 미루지 마세요! 도파밍이 당신의 자제력을 키워드립니다!

숏폼 시청과 충동구매 같은 도파민 습관을 스스로 조절하도록 돕는 웹앱(PWA)이에요.
휴대폰·노트북 어디서든 같은 계정으로 쓰고, 앱처럼 설치할 수 있어요.

**사이트 주소:** https://hidetomato-1.github.io/Do-farming/

## 만드는 순서

| 단계 | 내용 | 상태 |
|---|---|---|
| 1 | 뼈대 · 디자인 · PWA · 자동 배포 | ✅ |
| 2 | Firebase · Google 로그인 · 기기 간 동기화 | 🔧 설정 대기 |
| 3 | 집중 시간 + 마인 코인 | |
| 4 | 홈 "내가 가는 길" | |
| 5 | 숏폼 대신 퀴즈 + 오답 노트 | |
| 6 | 충동구매 체크 + 이번 달 지출 | |
| 7 | 마무리 · 친구 공유 준비 · 확장 프로그램 연결 지점 | |

## 폴더 안내 (어디에 뭐가 있나)

```
src/
  pages/        화면 하나 = 파일 하나 (Home, Focus, Quiz, Impulse ...)
  components/   여러 화면에서 같이 쓰는 부품 (메뉴, 코인, 길 그림 ...)
  lib/rules.js  코인·레벨 규칙 숫자 ← 규칙을 바꾸고 싶으면 여기만!
  services/     로그인·저장 담당
    firebaseConfig.js  Firebase 주소표 ← 2단계에서 여기에 붙여 넣어요
    db.js              데이터 구조 설명 + 코인 주는 함수(awardCoins)
  styles.css    색과 디자인 ← 색을 바꾸고 싶으면 맨 위 :root만!
public/icons/   앱 아이콘
firestore.rules Firebase 보안 규칙 (콘솔 Rules 탭에 붙여 넣기)
.github/workflows/deploy.yml   main에 올리면 자동으로 사이트 배포
```

## 직접 해야 하는 일

- [1단계: GitHub Pages 켜기](docs/1단계-GitHub-Pages-켜기.md) ✅
- [2단계: Firebase 설정하기](docs/2단계-Firebase-설정.md)
