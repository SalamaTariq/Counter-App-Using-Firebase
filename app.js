// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
    import { getDatabase, ref,set,onValue} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDj9Je-tV5OtHPz_MGEgdJxy4ydCF-Z4gw",
    authDomain: "real-time-database-5239f.firebaseapp.com",
    databaseURL: "https://real-time-database-5239f-default-rtdb.firebaseio.com",
    projectId: "real-time-database-5239f",
    storageBucket: "real-time-database-5239f.firebasestorage.app",
    messagingSenderId: "586642691701",
    appId: "1:586642691701:web:a43ce14009b90e47d30a3c",
    measurementId: "G-55LB3P7JCZ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db=getDatabase(app);
  const counterRef=ref(db,"counterRef");

  function updateCounter(value){
    set(counterRef,(value))
  };

document.getElementById("increment").addEventListener("click",()=>{
    let count =Number(document.getElementById("counter").innerHTML)
    updateCounter(count + 1);
});

document.getElementById("decrement").addEventListener("click",()=>{
    let count =Number(document.getElementById("counter").innerHTML)
    updateCounter(count - 1);
});

document.getElementById("reset").addEventListener("click",()=>{
    updateCounter(0);
});

onValue(counterRef, function(snapshot){
    document.getElementById("counter").innerHTML=snapshot.val();
});




