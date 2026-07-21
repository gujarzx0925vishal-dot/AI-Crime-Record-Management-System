import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getDatabase,
ref,
push,
onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {

apiKey: "YOUR_API_KEY",

authDomain: "ai-crime-record.firebaseapp.com",

databaseURL: "https://ai-crime-record-default-rtdb.asia-southeast1.firebasedatabase.app",

projectId: "ai-crime-record",

storageBucket: "ai-crime-record.firebasestorage.app",

messagingSenderId: "898324675573",

appId: "1:898324675573:web:6922eab3e100fc8005febc"

};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

window.saveRecord = async function(){

let criminalName=document.getElementById("criminalName").value;

let crimeType=document.getElementById("crimeType").value;

let location=document.getElementById("location").value;

let crimeDate=document.getElementById("crimeDate").value;

if(criminalName=="" || crimeType=="" || location=="" || crimeDate==""){

alert("Fill all fields");

return;

}

try{

const crimeRef=ref(db,"CrimeRecords");

await push(crimeRef,{

criminalName,

crimeType,

location,

crimeDate

});

alert("Record Saved Successfully");

document.getElementById("criminalName").value="";

document.getElementById("crimeType").value="";

document.getElementById("location").value="";

document.getElementById("crimeDate").value="";

loadRecords();

}catch(err){

alert(err.message);

console.log(err);

}

}

window.loadRecords=function(){

const crimeRef=ref(db,"CrimeRecords");

onValue(crimeRef,function(snapshot){

let html="";

snapshot.forEach(function(child){

const data=child.val();

html+=`

<div class="record">

<b>Criminal Name :</b> ${data.criminalName}<br><br>

<b>Crime Type :</b> ${data.crimeType}<br><br>

<b>Location :</b> ${data.location}<br><br>

<b>Crime Date :</b> ${data.crimeDate}

</div>

`;

});

document.getElementById("output").innerHTML=html;

});

}

window.onload=function(){

loadRecords();

}