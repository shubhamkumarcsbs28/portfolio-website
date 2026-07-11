// Firebase Configuration
// Replace these values with your own Firebase project credentials
// Get them from: https://console.firebase.google.com/

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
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
