// Firebase Configuration
// Replace with your actual Firebase project credentials

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Enable Firestore persistence for offline support
db.enablePersistence()
    .then(() => {
        console.log('Firestore persistence enabled');
    })
    .catch((err) => {
        console.warn('Firestore persistence error:', err);
    });

// Export for use in other files
window.firebaseDb = db;
window.isFirebaseConfigured = () => {
    return firebaseConfig.apiKey !== "YOUR_API_KEY";
};

console.log('Firebase initialized successfully');