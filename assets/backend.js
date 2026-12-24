import {firebaseConfig,adminUid} from './firebase-config.js';
export const configured=Boolean(firebaseConfig.apiKey&&firebaseConfig.authDomain&&firebaseConfig.projectId&&firebaseConfig.appId);
export const approvedUid=adminUid;
export async function connect(){
 if(!configured)throw Error('Firebase is not configured.');
 const base='https://www.gstatic.com/firebasejs/13.5.1/';
 const [app,auth,db]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
 const instance=app.initializeApp(firebaseConfig), authentication=auth.getAuth(instance),database=db.getFirestore(instance),ref=db.doc(database,'portfolio','content');
 return {auth:authentication, watchAuth:cb=>auth.onAuthStateChanged(authentication,cb),login:(email,password)=>auth.signInWithEmailAndPassword(authentication,email,password),logout:()=>auth.signOut(authentication),watch:(cb,err)=>db.onSnapshot(ref,s=>cb(s.exists()?s.data():null),err),read:async()=>{const s=await db.getDoc(ref);return s.exists()?s.data():null},save:data=>db.setDoc(ref,data)};
}
