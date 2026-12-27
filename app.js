// ===== FIREBASE CONFIG: নিচের লাইনটা আপনার কোড দিয়ে বদলান =====
const firebaseConfig = {apiKey:"AIzaSyAb71OpEL5Wo-9OfqJGmR75BWiR92LkmHE",authDomain:"koushik-mobile.firebaseapp.com",projectId:"koushik-mobile",storageBucket:"koushik-mobile.firebasestorage.app",messagingSenderId:"211055449557",appId:"1:211055449557:web:08008b043ff2165b53195c"};
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAb71OpEL5Wo-9OfqJGmR75BWiR92LkmHE",
  authDomain: "koushik-mobile.firebaseapp.com",
  projectId: "koushik-mobile",
  storageBucket: "koushik-mobile.firebasestorage.app",
  messagingSenderId: "211055449557",
  appId: "1:211055449557:web:c82ff225c8b8cb8f53195c",
  measurementId: "G-FPL7PVQ1X0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
function home(){show(`<div class="band"><h2>কৌশিক মোবাইল শোরুম</h2></div><p><img class="me" src="${ME}"></p>${logo}<h3>🎁 স্ক্র্যাচ করুন, ভাগ্য পরীক্ষা করুন!</h3><button onclick="entry()">Scratch Card Start Now</button><a class="own" href="#" onclick="owner()">Owner Login</a>`)}
function entry(){let s;try{s=JSON.parse(localStorage.km)}catch(e){}
 
 show(`${logo}<h3>আপনার তথ্য দিন</h3><input id="n" placeholder="নাম" maxlength="60"><input id="p" type="tel" placeholder="১০ সংখ্যার ফোন নাম্বার" maxlength="10"><input id="a" placeholder="অ্যাড্রেস" maxlength="150"><p>📅 ${new Date().toLocaleString('en-IN')}</p><button id="go" onclick="play()">স্ক্র্যাচ কার্ড খুলুন</button>${back}`)}
async function play(){const name=val('n'),phone=val('p'),address=val('a');
 if(!name||!address||!phoneOk(phone))return alert('নাম, সঠিক ফোন নাম্বার ও অ্যাড্রেস দিন');
 const r=crypto.getRandomValues(new Uint32Array(3)),k=Object.keys(G),d=today();
 const x={name,phone,address,day:d,gift:r[0]%10==0?k[r[1]%3]:'',coupon:'KM-'+(100000+r[2]%900000)};
 $('go').disabled=true;
 try{await pub.collection('plays').doc(phone+'_'+d).set({...x,ts:firebase.firestore.FieldValue.serverTimestamp()})}
 catch(e){$('go').disabled=false;return alert(e.code=='permission-denied'?'এই নাম্বারে আজ খেলা হয়ে গেছে। কাল আবার আসুন।':'ইন্টারনেট বা সেটআপ সমস্যা: '+e.message)}
 try{localStorage.km=JSON.stringify(x)}catch(e){} card(x)}
function card(x){show(`${logo}<h3>আঙুল দিয়ে ঘষুন</h3><div id="box">${x.gift?`<b>🎉 অভিনন্দন!</b><img src="${G[x.gift]||LOGO}"><b>${esc(x.gift)}</b>`:'<span style="font-size:50px">🍀</span><b>Better luck next time</b><span>পরের বারে আবার চেষ্টা করুন</span>'}<canvas width="270" height="270"></canvas></div><p>কুপন নং: <b>${x.coupon}</b><br>গিফট পেলে দোকানে এই স্ক্রিন দেখান</p>${back}`);
 const c=document.querySelector('canvas'),g=c.getContext('2d');g.fillStyle='#aaa';g.fillRect(0,0,270,270);g.fillStyle='#4a1205';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText('SCRATCH HERE',135,143);g.globalCompositeOperation='destination-out';
 c.onpointerdown=c.onpointermove=e=>{if(!e.buttons)return;const b=c.getBoundingClientRect();g.beginPath();g.arc((e.clientX-b.left)*270/b.width,(e.clientY-b.top)*270/b.height,22,0,7);g.fill()};
 c.onpointerup=()=>{const p=g.getImageData(0,0,270,270).data;let n=0;for(let i=3;i<p.length;i+=4)n+=!p[i];if(n>270*270*.4)c.remove()}}
async function isOwner(){try{const s=await db.doc('config/owner').get();return s.data()?.uid==auth.currentUser?.uid}catch(e){return false}}
const hasOwner=async()=>(await db.doc('config/owner').get()).exists;
async function owner(){if(auth.currentUser&&await isOwner())return dash();
 let made;try{made=await hasOwner()}catch(e){return show(`<h3>সেটআপ সমস্যা</h3><p>Firestore তৈরি ও Rules Publish করেছেন কিনা দেখুন।</p><p>${esc(e.message)}</p><button onclick="location.reload()">আবার চেষ্টা</button>`)}
 show(`${logo}<h3>${made?'🔒 Owner Login':'প্রথমে Owner অ্যাকাউন্ট বানান'}</h3><input id="p" type="tel" maxlength="10" placeholder="ID (ফোন নাম্বার)"><input id="w" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৬)">${made?'':'<input id="w2" type="password" placeholder="আবার পাসওয়ার্ড">'}<button onclick="sign(${!made})">${made?'লগ ইন':'অ্যাকাউন্ট বানান'}</button>${made?back:''}`)}
async function sign(isNew){const p=val('p'),w=$('w').value;if(!phoneOk(p))return alert('সঠিক ফোন নাম্বার দিন');
 if(isNew&&(w.length<6||w!=$('w2').value))return alert('দুই ঘরে একই পাসওয়ার্ড দিন, কমপক্ষে ৬ অক্ষর');
 const m=p+'@koushik-owner.app';
 try{if(isNew){try{await auth.createUserWithEmailAndPassword(m,w)}catch(e){if(e.code!='auth/email-already-in-use')throw e;await auth.signInWithEmailAndPassword(m,w)}
   await db.doc('config/owner').set({uid:auth.currentUser.uid})}else await auth.signInWithEmailAndPassword(m,w);
  if(!await isOwner())throw Error('এটা Owner অ্যাকাউন্ট নয়');dash()}
 catch(e){await auth.signOut();alert('হলো না। নাম্বার/পাসওয়ার্ড ও Firebase সেটআপ দেখুন।\n'+(e.code||e.message))}}
async function start(){try{if(!await hasOwner())return owner()}catch(e){return owner()}home()}
async function dash(){try{const q=await db.collection('plays').where('day','==',day).get();rows=q.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.ts-b.ts)}catch(e){return alert(e.message)}
 const won=rows.filter(r=>r.gift);
 show(`${logo}<h3>কৌশিক মোবাইল শোরুম — রিপোর্ট<br>${iso(day)}</h3><input class="no" type="date" value="${iso(day)}" onchange="if(this.value){day=Date.parse(this.value)/864e5;dash()}">
 <div class="st"><div><b>${rows.length}</b><br>স্ক্যান</div><div><b>${won.length}</b><br>গিফট</div><div><b>${rows.length-won.length}</b><br>পায়নি</div></div><p>${Object.keys(G).map(k=>k+': '+won.filter(r=>r.gift==k).length).join(' · ')}</p>
 <table><tr><th>সময়</th><th>নাম / ফোন / ঠিকানা</th><th>কুপন</th><th>গিফট</th><th class="no"></th></tr>${rows.map((r,i)=>`<tr><td>${r.ts.toDate().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</td><td>${esc(r.name)}<br>${esc(r.phone)}<br>${esc(r.address)}</td><td>${esc(r.coupon)}</td><td>${esc(r.gift)||'—'}</td><td class="no"><button onclick="edit(${i})">✏️</button><button onclick="del(${i})">🗑️</button></td></tr>`).join('')}</table>
 <div class="no"><button onclick="print()">⬇ PDF ডাউনলোড</button><button onclick="auth.signOut().then(home)">Logout</button>${back}</div>`)}
async function edit(i){const r=rows[i],u={};for(const[k,l]of[['name','নাম'],['address','অ্যাড্রেস'],['gift','গিফট (না পেলে ফাঁকা)']]){const v=prompt(l,r[k]);if(v===null)return;u[k]=v.trim()}
 await db.collection('plays').doc(r.id).update(u);dash()}
async function del(i){if(confirm(rows[i].name+' — ডিলিট করবেন? ডিলিট করলে এই নাম্বার আজ আবার খেলতে পারবে।')){await db.collection('plays').doc(rows[i].id).delete();dash()}}
if(firebaseConfig.apiKey){const app=firebase.initializeApp(firebaseConfig);auth=app.auth();db=app.firestore();pub=firebase.initializeApp(firebaseConfig,'customer').firestore();start()}
else show('<h3>সেটআপ বাকি: index.html-এ firebaseConfig বসান</h3>');
