//1-digital clock//
// let as1 = setInterval(() => {
//     let now = new Date();   
//     let hours = now.getHours();
//     let minutes = now.getMinutes();
//     let seconds = now.getSeconds();
//     console.log(hours + ":" + minutes + ":" + seconds);
// },1000);
// console.log(as1);

// setTimeout(()=>{
//     clearInterval(as1);
// },3000)

//2-age calculator//
// let birthyear = 2002;   

// let currentyear = new Date().getFullYear();  

// let age = currentyear - birthyear;

// console.log("Your age is " + age);

//3-website loading simulation//
// console.log("Website Loading...");
// setTimeout(() => {
//     console.log("Website Loaded Successfully.");
// }, 3000);


//4-automatic notification system//
// let as2 = setInterval(() => {
//     console.log("Take a short break");
// }, 5000); 

// setTimeout(() => {
//     clearInterval(as2)
// }, 20000);

//5-online order status system//
// console.log("Order Placed")
// setTimeout(() => {
//     console.log("Order Preparing.")
// }, 2000);

// setTimeout(() => {
//     console.log("Out for Delivery.")
// }, 5000);

// setTimeout(() => {
//     console.log("Order Delivered.")
// }, 8000);

//6-API Data Viewer//
// let apilink = "https://jsonplaceholder.typicode.com/todos/"
// fetch(apilink).then((data)=>{

//     return data.json()
// })
// .then((jsData)=>{

//    jsData.forEach((c,i,t)=>{

//     console.log(c.title);
//     })
// })
// .catch((message)=>{

//     console.log(message);
// })

//7-Completed Task Filter//
// let apilink = "https://jsonplaceholder.typicode.com/todos/"
// fetch(apilink).then((data)=>{

//     return data.json()
// })
// .then((jsData)=>{
//     jsData.filter(todo => todo.completed === true) 
//     jsData.forEach((c,i,t)=>{
        

//     console.log(c.title);
//     })
// })
// .catch((error)=>{

//     console.log(error);
// })
//8-API Error Handling//
// let apilink = "https://jsonplaceholder.typicode.com/todos/"
// fetch(apilink).then((data)=>{

//     return data.json()
// })
// .then((jsdata)=>{
//     console.log("Data received",jsdata);
// })
// .catch((error)=>{

//     console.log("server not found",error);
// })
// .finally(() => {
//       console.log("Process Completed");
//   });

//9-Meeting Countdown Timer//
// let time = 10;

// let timer = setInterval(function() {
//     console.log(time);
//     time--;

//     if (time < 0) {
//         clearInterval(timer);
//         console.log("Meeting Started");
//     }
// }, 1000);

//10-Login Session Timeout//
// console.log("User Logged In");
// let as3 = setTimeout(() => {
//     console.log("Session Expired");
// }, 10000);

