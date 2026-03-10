//1.FUNCTIONS//
//1//
// function greetUser(name){
//     console.log("Welcome to Stackly, " + name);
// }
// greetUser("Ajaykumar J");

//2//
// function calculateSalary(basic, bonus){
//     return basic + bonus;
// }
// console.log(calculateSalary(50000, 2000));

//3//
// function checkEvenOdd(num) {
//     if (num % 2 === 0){
//         return "Even";
//     }
//     else{
//         return "Odd";
//     }
// }
// console.log(checkEvenOdd(8))
// console.log(checkEvenOdd(5))

//4//
// function findMax(a,b,c){
//     if (a >= b && a >= c) {
//         return "a is max"
//     }
//     else if (b >= a && b >= c) {
//         return "b is max"
//     }
//     else{
//         return "c is max"
//     }
// }
// console.log(findMax(8,7,9))
// console.log(findMax(10,7,6))
// console.log(findMax(8,12,5))

//5//
// function calculateGST(price) {
//     return price + (price * 0.18);
// }

// console.log(calculateGST(50000));

//6//
// function login(username, password){
//     if (username === "admin" && password === "1234"){
//         return "Login Successful";
//     }
//     else{
//         return "Invalid Username or Password";
//     }
// }
// console.log(login("admin", "1234"));
// console.log(login("ajay", "1234"));
// console.log(login("admin", "5432"));

//2.default parameters//
//1//
// function createEmployee(name, role = "Trainee") {
//     console.log("Employee Name: " + name);
//     console.log("Role: " + role);
// }
// createEmployee("Ajaykumar J");
// createEmployee("Vijay", "Data Analyst");

//2//
// function calculateDiscount(price, discount = 10){
//     let discount_Price = price - (price * discount / 100);
//     return discount_Price;
// }

// console.log(calculateDiscount(2500)); 
// console.log(calculateDiscount(4000, 25));

//3//
// function orderFood(item, quantity = 1){
//     console.log("Item: " + item);
//     console.log("Quantity: " + quantity);
// }

// orderFood("grill chicken");
// orderFood("biriyani", 3);

//4.hosting//
//1//
// var name = "ajay";
// function myself() {
//      console.log("My Name is:", name);
//  }
// myself();

//2//
// let name ="ajay"

// function greet()
// {
//     console.log(name);
//     let name ="vijay";
// }
// greet()

//3//
// myname();
// function myname(){
//     console.log("hello iam ajay");
// }

//5.function type//
//1//
// function namedfunction() {
//     console.log("Named Function Example");
// }
// namedfunction();

//2//
// let multiplication = function(a,b){
//     return a * b;
// }
// console.log(multiplication(3,4));

//3//
// let square = (n) =>{
//     return n * n;
// }

// console.log(square(5));

//6.callback&higherorder function//
//1//
// function processData(callback){
//     console.log("Processing Data...");
//     callback();
// }
// function done() {
//     console.log("Callback function executed");
// }
// processData(done);

// function calculate(a, b, operation) {
//     return operation(a, b);
// }

// function add(a, b) {
//     return a + b;
// }

// function sub(a, b) {
//     return a - b;
// }

// console.log(calculate(10, 5, add));
// console.log(calculate(10, 5, sub));

//3//
// function calculation(a, b, callback) {
//     let sum = a + b;
//     console.log("Result:", sum);
//     callback();
// }

// function taskcompleted() {
//     console.log("Task Completed");
// }

// calculation(5, 7, taskcompleted);

//4//
// function Userdata(callback) {
//     let user = {
//         name: "ajay",
//         age: 23,
//     }

//     callback(user);
// }

// function display(user) {
//     console.log("Name:", user.name);
//     console.log("Age:", user.age);
// }

// Userdata(display);

//7.currying//
//1//
// function add(a){
//     return function(b){
//         return function(c){
//             return a + b + c;
//         }
//     }
// }

// console.log(add(1)(2)(3));

//2//
// function multiply(a){
//     return function(b){
//         return function(c){
//             return a * b * c;
//         }
//     }
// }

// console.log(multiply(2)(4)(3));

//IIFE//
//1//
// (function() {
//     console.log("Website Loaded");
// })();

//2//
// (function(price, discount) {
//     let discount_Price = price - (price * discount / 100);
//     console.log("Discount:", discount_Price);
// })(2500, 10);

//9.GENERATOR FUNCTION//
//1//
// function* DiscountGenerator() {
//     yield "WELCOME BONUS100";
//     yield "FIRST MOVIE TICKET FREE";
//     yield "PIZZAMANIA50";
// }

// let coupon = DiscountGenerator();

// console.log(coupon.next().value);
// console.log(coupon.next().value);
// console.log(coupon.next().value);

//2//
// function* motivationalmessage() {
//     yield "keep smiling life is short!";
//     yield "smarter and sharper!";
//     yield "always be happy!";
// }

// let messages = motivationalmessage();

// console.log(messages.next().value);
// console.log(messages.next().value);
// console.log(messages.next().value);

//10 spread operator//
//1//
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let combined = [...arr1, ...arr2];

// console.log(combined)

//2//
// let array = [10, 20, 30];

// let clone = [...array];

// console.log(clone);

//3//
// let obj1 = { name: "John" };
// let obj2 = { role: "Developer" };

// let merge = { ...obj1, ...obj2 };

// console.log(merge);

//11.rest operator//
//1//
// function sumAll(...numbers) {
//     let sum = 0;

//     for (let n of numbers) {
//         sum += n;
//     }

//     return sum;
// }

// console.log(sumAll(1, 2, 3, 4));

//2//
// function Arguments(first, ...rest) {
//     console.log("First Argument:", first);
//     console.log("Rest Arguments:", rest);
// }

// Arguments(1, 2, 3, 4);

//3//
// function product(...prices){
//     let total = 0;
//     for (let rate of prices){
//         total += rate;
//     }
//     return total;
// }
// console.log(product(1000, 2250, 6300));

//12.destructuring//
//1//
// let arr = [1, 2, 3, 4];
// let [a, b, c, d] = arr;
// console.log(a, b, c, d);

//2//
// let obj = {
//     name:"Naveen",
//     role:"Developer",
//     salary:40000

// }
// let {name,role,salary} = obj;
// console.log(name, role, salary);

//3//
// let arr = [1, 2, 3, 4];

// let [first, , , last] = arr;

// console.log(first, last);

//4//
// let array = [1, 2, [3, 4]];

// let [a, b, [c, d]] = array;

// console.log(a, b, c, d);

//array manipulation//
//1//
// let arr = [1, 2, 3, 4, 5];

// arr.push(6);
// console.log("After push:", arr);
 
// arr.pop();
// console.log("After pop:", arr);

// arr.shift();
// console.log("After shift:", arr);
 

// arr.unshift(1);
// console.log("After unshift:", arr);

//2//

let arr = [1, 2, 3, 40, 50, 6];

arr.splice(3, 2, 4, 5);

console.log(arr);






