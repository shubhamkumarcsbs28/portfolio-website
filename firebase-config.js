// Firebase Configuration
// Replace these values with your own Firebase project credentials
// Get them from: https://console.firebase.google.com/

const firebaseConfig = {
  apiKey: "AIzaSyCgNoemFhOfPmJnmUz3VXwr9rEaThmVl4Y",
  authDomain: "portfolio-website-8f634.firebaseapp.com",
  projectId: "portfolio-website-8f634",
  storageBucket: "portfolio-website-8f634.firebasestorage.app",
  messagingSenderId: "687964133735",
  appId: "1:687964133735:web:bc7ebfdb1bb22bb062b7c2"
};

// Check if Firebase is properly configured
function isFirebaseConfigured() {
    return firebaseConfig.apiKey !== "YOUR_API_KEY" && 
           firebaseConfig.projectId !== "YOUR_PROJECT_ID";
}

// Initialize Firebase only if configured
let db = null;
if (isFirebaseConfigured() && typeof firebase !== 'undefined') {
    try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        console.log('✅ Firebase initialized successfully');
    } catch (error) {
        console.error('❌ Firebase initialization error:', error);
        db = null;
    }
} else {
    console.warn('⚠️ Firebase not configured. Using localStorage fallback.');
    console.warn('📝 Follow FIREBASE_SETUP.md to configure Firebase for cross-device sync.');
}

// Make functions globally accessible
if (typeof window !== 'undefined') {
    window.isFirebaseConfigured = isFirebaseConfigured;
    window.db = db;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { db, isFirebaseConfigured };
}
