const clock=document.querySelector("#clock");
//const clock=document.getElementById("clock");


setInterval(function(){

let date =new Date(); //new keyword uses to create an object of the class Date and store it in the variable date
// console.log(date.toLocaleDateString());
clock.innerHTML=date.toLocaleTimeString();
},1000)



//setInterval(()=>{},1000)

// new Date() ---->Returns current date & time (string)

// ⚠️ Important Difference/

// 🔹 Date() vs new Date()

// Expression	                    Output Type
// Date()	                          String
// new Date()                         Object