import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDFNsdpCWf3ofuJLONZCd9wX3kQHFoygiI",
  authDomain: "webbound-portal.firebaseapp.com",
  projectId: "webbound-portal",
  storageBucket: "webbound-portal.firebasestorage.app",
  messagingSenderId: "980236403083",
  appId: "1:980236403083:web:49f1e44a19213a34f2af8e",
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const DEMO_EMAIL = "demo@webbound.in"
const DEMO_PASSWORD = "Password123!"

async function run() {
  console.log(`\nAttempting to create demo account in Firebase project (${firebaseConfig.projectId})...`)
  console.log(`Email: ${DEMO_EMAIL}`)
  console.log(`Password: ${DEMO_PASSWORD}\n`)

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, DEMO_EMAIL, DEMO_PASSWORD)
    console.log(`✅ SUCCESS! Demo account created successfully!`)
    console.log(`User UID: ${userCredential.user.uid}`)
    console.log(`Email: ${userCredential.user.email}`)
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log(`ℹ️ Account '${DEMO_EMAIL}' already exists in your Firebase project!`)
      try {
        await signInWithEmailAndPassword(auth, DEMO_EMAIL, DEMO_PASSWORD)
        console.log(`✅ Verified: Existing account credentials (${DEMO_EMAIL} / ${DEMO_PASSWORD}) are valid!`)
      } catch (signInErr) {
        console.log(`⚠️ Password may differ. Error verifying sign in:`, signInErr.message)
      }
    } else if (error.code === 'auth/operation-not-allowed') {
      console.error(`❌ Email/Password sign-in is NOT enabled in your Firebase Console yet.`)
      console.error(`Please open Firebase Console -> Authentication -> Sign-in method -> Click 'Email/Password' and Enable it.`)
      process.exit(1)
    } else {
      console.error(`❌ Failed to create demo account:`, error.message, error.code)
      process.exit(1)
    }
  }
}

run()
