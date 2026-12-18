# 1단계: GitHub Pages 켜기 (한 번만 하면 돼요)

GitHub Pages는 GitHub이 무료로 내 사이트를 인터넷에 올려 주는 기능이에요.
한 번 켜 두면, 코드가 `main` 브랜치에 들어갈 때마다 사이트가 **자동으로** 업데이트돼요.

---

## A. Pages 켜기

1. 컴퓨터 브라우저로 https://github.com/hidetomato-1/Do-farming 에 들어가요.
2. 저장소 이름 아래 메뉴 줄에서 맨 오른쪽 **⚙️ Settings** 를 눌러요.
   - 안 보이면 메뉴 줄 오른쪽의 **⋯** 를 누르면 나와요.
3. 왼쪽 메뉴를 아래로 내려서 **Code and automation** 묶음 안의 **Pages** 를 눌러요.
4. **Build and deployment** 칸의 **Source** 드롭다운을 눌러요.
5. **GitHub Actions** 를 골라요. (저장 버튼은 없어요. 고르면 바로 적용돼요.)

## B. 코드를 main에 합치기

지금 만든 코드는 `claude/elegant-pascal-icwxc2` 라는 작업용 브랜치에 있어요.
사이트는 `main` 브랜치 기준으로 만들어지니까 합쳐 줘야 해요.

1. 저장소 첫 화면 위쪽에 노란 띠로 **"claude/elegant-pascal-icwxc2 had recent pushes"** 가 보이면 **Compare & pull request** 를 눌러요.
   - 안 보이면 위쪽 **Pull requests** 탭 → 초록색 **New pull request** → 오른쪽 **compare:** 에서 `claude/elegant-pascal-icwxc2` 선택.
2. 초록색 **Create pull request** 를 눌러요.
3. 다음 화면 아래쪽의 초록색 **Merge pull request** → **Confirm merge** 를 눌러요.

## C. 배포 확인

1. 저장소 위쪽 **Actions** 탭을 눌러요.
2. **사이트 배포** 가 노란 동그라미(진행 중)로 돌다가 **초록 체크 ✅** 가 되면 성공이에요. (1~2분)
3. https://hidetomato-1.github.io/Do-farming/ 에 들어가 보세요!

### 빨간 ❌ 가 떴다면?
- 그 줄을 눌러서 나오는 화면을 캡처해서 보여 주세요. 같이 고쳐요.
- 가장 흔한 원인: A단계에서 Source를 **GitHub Actions** 로 안 바꾼 경우예요.

---

## 휴대폰에 앱으로 설치해 보기

- **아이폰:** Safari로 사이트 열기 → 아래 공유 버튼 ⬆︎ → **홈 화면에 추가**
- **안드로이드:** Chrome으로 열기 → 오른쪽 위 ⋮ → **앱 설치** (또는 홈 화면에 추가)
- **노트북:** Chrome/Edge 주소창 오른쪽 끝의 설치 아이콘 클릭
