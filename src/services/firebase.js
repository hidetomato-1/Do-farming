// Firebase 시작하기. 다른 파일은 여기서 auth, db만 가져다 써요.
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore'
import { firebaseConfig } from './firebaseConfig.js'

export const isFirebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

let auth = null
let db = null

if (isFirebaseReady) {
  const app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  auth.languageCode = 'ko'
  // 기기에 데이터를 저장해 둬서, 인터넷이 잠깐 끊겨도 앱이 동작하고 나중에 자동으로 맞춰져요
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  })
}

export { auth, db }
