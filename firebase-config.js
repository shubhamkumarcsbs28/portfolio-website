// Firebase Configuration
// Replace with your actual Firebase project credentials

const firebaseConfig = {
  apiKey: "AIzaSyCgNoemFhOfPmJnmUz3VXwr9rEaThmVl4Y",
  authDomain: "portfolio-website-8f634.firebaseapp.com",
  projectId: "portfolio-website-8f634",
  storageBucket: "portfolio-website-8f634.firebasestorage.app",
  messagingSenderId: "687964133735",
  appId: "1:687964133735:web:bc7ebfdb1bb22bb062b7c2"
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