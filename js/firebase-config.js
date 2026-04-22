// Paste your Firebase project's config below. You can get this from the Firebase console -> Project settings.
// Example:
// const firebaseConfig = {
//   apiKey: "...",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project-id",
//   storageBucket: "your-project.appspot.com",
//   messagingSenderId: "...",
//   appId: "..."
// };

// Replace the placeholder below with your real config.
const firebaseConfig = {
  apiKey: "REPLACE_ME",
  authDomain: "REPLACE_ME",
  projectId: "REPLACE_ME",
  storageBucket: "REPLACE_ME",
  messagingSenderId: "REPLACE_ME",
  appId: "REPLACE_ME"
};

// initialize app when firebase script loads
if (typeof firebase !== 'undefined' && firebase && firebase.initializeApp) {
  firebase.initializeApp(firebaseConfig);
}
