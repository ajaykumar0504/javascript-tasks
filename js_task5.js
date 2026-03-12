// //1// employee salary analysis system
// let employees = [
//  {name:"Ravi", salary:25000},
//  {name:"Meena", salary:60000},
//  {name:"Arun", salary:45000},
//  {name:"Priya", salary:80000},
//  {name:"John", salary:30000}
// ]
// //1//
// let qus1 = employees.filter((c,i,t)=>{
//     return c.salary>40000
// })
// console.log(qus1);

// //2//
// let qus2 = employees.find((c,i,t)=>{
//     return c.salary>70000
// })
// console.log(qus2)

// //3//
// let totalsalary = employees.reduce((acc, c, i, t) => {
//     return acc + c.salary;
// },0);

// console.log(totalsalary);

// //4//
// let qus4=employees.filter((c,i,t)=>{
//     return c.salary<20000
// })
// console.log(qus4);

// //5//
// let qus5=employees.filter((c,i,t)=>{
//     return c.salary>20000
// })
// console.log(qus5);

// //2.E-cmmerce product search//

// let products = ["laptop","mobile","tablet","smartwatch","mobile"]
// //1//
// let includesval=products.includes("tablet");
// console.log(includesval);
// //2//
// let fromindexval = products.indexOf("mobile");
// console.log(fromindexval);
// //3//
// let lastindexval = products.lastIndexOf("mobile");
// console.log(lastindexval);
// //4//
// let includesval_1 = products.includes("laptop");
// console.log(includesval_1);

// //3.website username formatter//
// let username = "  naveenkumar  "
// //1//
// console.log(username.trim());
// //2//
// console.log(username.toUpperCase());
// //3//
// console.log(username.toLowerCase());
// //4//
// console.log(username.slice(2,8));

// //4.game platform dataprocessing//
// //1//
// let games = ["cricket","football","hockey","tennis"]

// games.forEach((c,i,t)=>{
//     console.log(c);
// })

// //2//
// let Games = ["cricket","football","hockey","tennis"];

// let newarray = games.map(game => "Game : " + game);

// console.log(newarray);

// //5.student marks analyzer//
// let marks =[45,90,23,67,88,12]
// //1//
// let newsort=marks.sort((a,b)=>{
//     return a-b
// })
// console.log(newsort)

// //2//
// let newsort1=marks.sort((a,b)=>{
//     return b-a
// })
// console.log(newsort1)

// //3//
// let reverse = marks.reverse();
// console.log(reverse);

// //6.salary report generator//
// let salaries = [10000,20000,30000,40000]
// //1//
// let totalSalary = salaries.reduce((a,c,i,t) => a + c, 0);
// console.log(totalSalary);
// //2//
// let averageSalary = totalSalary / salaries.length;
// console.log(averageSalary);

//7.URL Processor//
// let url = "www-stackly-com"
// let a = url.split("-");
// console.log(a);

//8.job role modifier//
// let role = "python developer"
// //1//
// console.log(role.replace("python","javascript"));
// //2//
// console.log(role.startsWith("python"));
// //3//
// console.log(role.endsWith("developer"));

//9.nested array data cleanup//
// let data = [1,2,[3,4,[5,6]]];
// let a = data.flat(Infinity);
// console.log(a);

//10.sports data slice//
// let sports = ["cricket","football","tennis","hockey","golf"]
// //1//
// let q1=sports.slice(1,3);
// console.log(q1);
// //2//
// let q2=sports.slice(0,3);
// console.log(q2);


