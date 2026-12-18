// Optional cloud sync. Does nothing until firebase-config.js is filled in.
(function () {
  if (!window.firebase || !window.FIREBASE_CONFIG || !FIREBASE_CONFIG.apiKey) return;
  firebase.initializeApp(FIREBASE_CONFIG);
  const auth = firebase.auth(), db = firebase.firestore();
  let ref = null;
  auth.onAuthStateChanged(async (u) => {
    if (!u) return auth.signInAnonymously().catch(console.error);
    ref = db.collection('users').doc(u.uid);
    window.cloudUser = !u.isAnonymous;
    try {
      const s = await ref.get();
      const r = s.exists && s.data().state;
      if (r && (r.xp || 0) >= (S.xp || 0)) {           // keep whichever copy has more progress
        Object.assign(S, r);
        localStorage.setItem('ko2', JSON.stringify(S));
      } else { ref.set({ state: S, updated: Date.now() }); }
      render();
    } catch (e) { console.error(e); }
  });
  window.cloudSave = () => { if (ref) ref.set({ state: S, updated: Date.now() }).catch(console.error); };
  window.cloudLogin = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(() => toast('Sign-in was cancelled or blocked.'));
})();
