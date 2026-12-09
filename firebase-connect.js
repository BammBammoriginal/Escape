import {firebaseConfig,organizerUid} from './firebase-config.js';
export async function connect(){
 if(!firebaseConfig || !organizerUid) throw Error('Firebase noch nicht eingerichtet.');
 const [a,u,f]=await Promise.all(['app','auth','firestore'].map(n=>import('https://www.gstatic.com/firebasejs/10.14.1/firebase-'+n+'.js')));
 const app=a.initializeApp(firebaseConfig), auth=u.getAuth(app), db=f.getFirestore(app);
 await auth.authStateReady();
 return {u,f,auth,db,organizerUid};
}
