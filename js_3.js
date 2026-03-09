// section-1 if /if else//
//1//
// let num = 15
//     if(num>= 10){
//          console.log("number is big");
        
//      }else{
//          console.log("number is not big");
        
//      }

//2//
//  let age =20
//      if (age>=18) {

//      console.log("eligible for vote");
    
        
//     }else{
//          console.log("not eligible for vote");
//     }

//3//
// let temperature= 28
//      if (temperature>30) {
//          console.log(" hot");
//     }else{
//          console.log("cool");
//     }

//4//
// let num = 5
//      if (num>0) {
//         console.log("positive number");
//     }else{
//         console.log("negative number");
//     }

//5//
// let num= 46
// if (num % 2 == 0) {
//     console.log("even number");
// }
// else{
//     console.log("add number");
// }

//section 2-else if//
//1//
// let grade = 82
// if (grade >=90) {
//     console.log("Grade A");
// }
// else if(grade >=70) {
//     console.log("Grade b");
// }
// else if(grade >=50){
//     console.log("Grade c");
// }
// else{
//     console.log("fail");
// }

//2//
// let hour = 19
// if (hour >=6 && hour <= 11 ) {
//     console.log("good morning");
// }
// else if ( hour >=12 && hour <= 15){
//     console.log("good afternoon");
// }
// else if(hour >=16 && hour <= 18){
//     console.log("good evening");
// }
// else{
//     console.log("good night");
// }

//3//
// let  num = 2
// if (num >0) {
//     console.log("postive number");
// }
// else if (num < 0){
//     console.log("negative number");
// }
// else{
//     console.log("value is zero");
// }

//4//
// let score = 56
// if (score >= 100) {
//     console.log("WINNER");
// }
// else if (score >=50 && score <= 99) {
//     console.log("GOOD");
// }
// else{
//     console.log("TRY AGAIN");
// }

//5//
// let a = 25;
// let b = 42;
// let c = 18;

// if (a >= b && a >= c){
//     console.log("The largest number is:"+ a);
// }
// else if (b >= a && b >= c) {
//     console.log("The largest number is:"+ b);
// }
// else {
//     console.log("The largest number is:"+ c);
// }

//section 3-switch statement//
//1//
// let days = "2"
//      switch (days) {
//         case "1": console.log("monday");break;
//         case "2" : console.log("tuesday");break;
//         case "3":console.log("wednsday");break;
//         case "4":console.log("thursday");break;
//         case "5":console.log("friday");break;
//         case "6":console.log("saturday");break;
//         case "7":console.log("sunday");break;
//         default :console.log("not valid");
//     }

//2//
// let signal = "green"
// switch (signal) {
//     case "red":console.log("stop");break;
//     case "yellow":console.log("ready to go");break;
//     case "green": console.log("go");break;
//     default:console.log("empty");
// }

//3//
// let month="hot"
// switch (month) {
//     case "hot":console.log("april","may","june","july"); break;
//     case "rainy":console.log("sep","aug","oct","nov");break;
//     case "winter":console.log("dec","jan","feb","march");break;
//     default: console.log("no season");
// }

//4//
// let role="admin"
// switch (role) {
//     case "admin":console.log("ajay");break;
//     case "user":console.log("ram");break;
//     case "guest":console.log("hari");break
//     default:console.log("no role");
// }

// 5//
// let grade = "A"
// switch (grade) {
//     case "A":console.log("good");break;
//     case "B":console.log("avg");break;
//     case "C": console.log("poor");break;
//     default:console.log("fail");
// }

//section-4-for loop//
//1//
// for(let a= 1; a<=10;a++){
//     console.log(a);
// }

//2//
// for(let a= 10; a<=1;a--){
//     console.log(a);
// }

//3//
// for (let a = 1;a<=20;a++){
//     if (a%2==0){
//         console.log(a)
//     }
// }

//4//
// for (let a = 1;a<=20;a++){
//     if (a%2==1){
//         console.log(a)
//     }
// }

//5//
// for(let a=1;a<=10;a++){
//     console.log("5x"+a+"="+(5*a));
// }

//section-5 while loop//
//1//
// let a = 1
// while (a >=0) {
//     console.log(a);
//     a++ 
// }

//2//
// let a = 5
// while (a >=0) {
//     console.log(a);
//     a-- 
// }

//3//
// let a = 1
// while (a <= 10) {
//     if(a % 2 == 0){
//         console.log(a)
//     }
//     a++
// }

//4//
// let a = 1
// while (a <= 10) {
//     if(a % 2 == 1){
//         console.log(a)
//     }
//     a++
// }

//5//
// let c= 1
// while (c<=5) {
//     console.log(c * c);
//     c++
// }

//section-6 do while//
//1//
// let a= 1
// do{
//     console.log(a);
//     a++
// }
// while(a<=5)

//2//
// let a= 5
// do{
//     console.log(a);
//     a--
// }
// while(a>=1)

//3//
// let a =3
// do{
//     console.log(a);
//     a =a + 3
// }
// while(a<=30)

//4//
// let a=4
// do{
//     if (a%4==0) {
//         console.log(a);
//     }a++
// }
// while (a<=20)

//5//
// let a=1
// do{
//     console.log(a);
//     a++
// }
// while (a<=10)

// section-7 for of//
//1//
// let a = "java script"
// for(let i of a){
//     console.log(i);
// }

//2//
// let fruits = ["apple","banana","orange"]
// for(let a of fruits ){
//     console.log(a)
// }

//3//
// let string="hello"
// for(let a of string){
//     console.log(string.length);
// }

//4//
// let message = "ajaykumar J";

// for (let char of message) {
//   switch (char.toLowerCase()) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//       console.log(char);
//       break;
//   }
// }

//5//
// let num = [10,20,30];
// let sum = 0;
// for(let a of num){
//     sum += a;
// }
// console.log("the sum of numbers is:"+ sum);

//section-8 for in(objects)
//1//
// let  student= {
//     name1 : "Ajay",
//     age : 23,
//     department:"ELC",
// }
// for(c in student ){
//     console.log(student[c]);
// }

//2//
// let keys = {
//     a : "html",
//     b : "java script",
//     c : "python"
// }
// for(let i in keys){
//     console.log(i);
// }

//3//
// let value={
//     name1:"ajay",
//     sub:"java script",
//     age:23
// }
// for(a in value){
//     console.log(a +":"+ value[a]);
    
// }

//sectio-9 function//
//1//
// function add(a,b) {
//     console.log(a+b);
// }
// add(10,20);

//2//
function square(num) {
    console.log(num*num);
}
square(5)