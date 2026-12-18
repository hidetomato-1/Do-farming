# 2단계: Firebase 설정하기 🔥

**Firebase** = 구글이 빌려주는 **창고 + 문지기**야.
- **창고 (Firestore)**: 코인과 기록을 보관해. 휴대폰과 노트북이 같은 창고를 보니까 기록이 똑같이 보여.
- **문지기 (Authentication)**: "너 누구야?" 하고 Google 계정으로 확인해.

할 일은 **5개**야. 천천히 따라와. 컴퓨터로 하는 게 편해.
(화면이 한국어로 나오면 괄호 안의 한국어 이름을 찾아.)

---

## 1️⃣ 창고 주인 되기 (프로젝트 만들기)

1. **https://console.firebase.google.com** 에 들어가서 Google 계정으로 로그인해.
2. **Create a Firebase project** (Firebase 프로젝트 만들기) 버튼을 눌러.
3. 프로젝트 이름에 `do-farming` 이라고 쳐. 약관 체크하고 **Continue** (계속).
4. **Gemini** 나 **Google Analytics** 를 켤지 물어보면 **꺼도 돼**. 끄고 **Continue**.
5. **Create project** (프로젝트 만들기) → 잠깐 기다렸다가 **Continue**.

## 2️⃣ 우리 앱 등록하고 "주소표" 받기

1. 프로젝트 첫 화면 가운데에 동그란 아이콘들이 있어. 그중 **`</>`** (웹) 모양을 눌러.
   - 안 보이면: 왼쪽 위 ⚙️ 톱니바퀴 → **Project settings** (프로젝트 설정) → 아래쪽 **Your apps** (내 앱) → **`</>`**
2. App nickname (앱 닉네임)에 `도파밍` 이라고 쳐.
3. **"Also set up Firebase Hosting"** 체크는 **하지 마**.
4. **Register app** (앱 등록)을 눌러.
5. 그러면 이런 글자 덩어리가 나와:
   ```
   const firebaseConfig = {
     apiKey: "AIza....",
     authDomain: "do-farming-xxxx.firebaseapp.com",
     projectId: "do-farming-xxxx",
     ...
   };
   ```
6. 👉 이 **`{ }` 안쪽 전체를 복사**해서 Claude한테 채팅으로 보내 줘.
   (이건 비밀번호가 아니라 "창고 주소표"라서 보내도 괜찮아.)
7. **Continue to console** (콘솔로 이동)을 눌러.

## 3️⃣ 문지기 세우기 (Google 로그인 켜기)

1. 왼쪽 메뉴에서 **Build** (빌드)를 펼치고 → **Authentication** 을 눌러.
2. **Get started** (시작하기)를 눌러.
3. **Sign-in method** (로그인 방법) 탭에서 **Google** 을 눌러.
4. 오른쪽 위 스위치를 **Enable** (사용 설정)로 켜.
5. **Support email** (지원 이메일)에서 내 이메일을 골라.
6. **Save** (저장).

## 4️⃣ 문지기한테 우리 집 주소 알려 주기 (승인된 도메인)

이걸 안 하면 사이트에서 로그인할 때 막혀!

1. Authentication 화면 위쪽의 **Settings** (설정) 탭을 눌러.
2. 왼쪽에서 **Authorized domains** (승인된 도메인)을 눌러.
3. **Add domain** (도메인 추가)을 눌러.
4. `hidetomato-1.github.io` 를 쳐. (앞에 https:// 나 뒤에 /Do-farming 은 **빼고**)
5. **Add** (추가).

## 5️⃣ 창고 만들고 자물쇠 달기 (Firestore + 보안 규칙)

**창고 만들기**
1. 왼쪽 메뉴 **Build** → **Firestore Database** 를 눌러.
2. **Create database** (데이터베이스 만들기)를 눌러.
3. 에디션을 물어보면 **Standard** 를 골라.
4. Location (위치)은 **asia-northeast3 (Seoul)** 을 골라. ⚠️ 나중에 못 바꿔.
5. **Start in production mode** (프로덕션 모드에서 시작)를 고르고 **Create** (만들기).

**자물쇠 달기** (내 기록은 나만 보게)
1. Firestore 화면 위쪽 **Rules** (규칙) 탭을 눌러.
2. 안에 있는 글자를 **전부 지워.**
3. 저장소의 [`firestore.rules`](../firestore.rules) 파일을 열고 내용을 **전부 복사**해서 붙여 넣어.
4. **Publish** (게시)를 눌러.

---

## ✅ 다 했으면

Claude한테 2️⃣에서 복사한 `firebaseConfig` 내용을 보내 줘.
Claude가 앱에 넣어 주면, 사이트에서 **진짜 Google 로그인**이 돼.

### 확인 방법
- 휴대폰에서 로그인 → 노트북에서도 같은 계정으로 로그인 → 코인이 똑같이 보이면 성공 🎉
- 카카오톡으로 링크를 열면 Google이 로그인을 막아. 그럴 땐 **다른 브라우저로 열기**를 눌러. (앱이 안내해 줘)
