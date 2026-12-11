/* Backend Firebase (Firestore + Anonymous Auth) untuk RafChat.
   Isi firebaseConfig dengan data dari Firebase Console (Project settings > Your apps > Web). */
const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  appId: "ISI_APP_ID"
};

(function () {
  try {
  if (/ISI_/.test(JSON.stringify(firebaseConfig))) throw new Error('firebaseConfig belum diisi');
  firebase.initializeApp(firebaseConfig);
  var db = firebase.firestore();
  // Beberapa jaringan memblokir WebSocket; mode ini otomatis beralih ke long-polling.
  db.settings({ experimentalAutoDetectLongPolling: true });
  var auth = firebase.auth();
  // Login anonim: tiap perangkat/browser dapat ID tetap, jadi profil tidak perlu diisi ulang.
  var ready = new Promise(function (resolve, reject) {
    var off = auth.onAuthStateChanged(function (u) {
      if (u) { off(); resolve(u); } else { auth.signInAnonymously().catch(reject); }
    });
  });
  window.claude = {
    use: function (name) {
      if (name === 'db') return ready.then(function () { return db; });
      if (name === 'user') return ready.then(function (u) { return { id: function () { return Promise.resolve(u.uid); } }; });
      return Promise.resolve(null);
    }
  };
  } catch (err) {
    window.claude = { use: function () { return Promise.reject(err); } };
  }
})();
