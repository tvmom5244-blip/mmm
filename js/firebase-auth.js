// Simple Firebase Google Sign-In handler (uses compat SDK included in auth.html)

function ensureFirebaseInitialized() {
  if (typeof firebase === 'undefined') return false;
  if (!firebase.apps || !firebase.apps.length) {
    try {
      firebase.initializeApp(firebaseConfig);
    } catch (e) {
      // already initialized or missing config
    }
  }
  return true;
}

function signInWithGoogle() {
  if (!ensureFirebaseInitialized()) {
    alert('Firebase لم يتم تهيئته، الصق إعدادات المشروع في js/firebase-config.js');
    return;
  }

  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider)
    .then((result) => {
      const user = result.user;
      alert('تم تسجيل الدخول باسم: ' + (user.displayName || user.email));
      // redirect or handle user data
      window.location.href = 'index.html';
    })
    .catch((error) => {
      console.error(error);
      alert('حدث خطأ أثناء تسجيل الدخول: ' + (error.message || error));
    });
}

// attach handler to google button (if present)
window.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.social.google');
  if (btn) btn.addEventListener('click', signInWithGoogle);
});
