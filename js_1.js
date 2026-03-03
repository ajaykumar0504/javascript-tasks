//task1//
let name ="Ajay";
let age = 23;
let city ="bangalore"

console.log("My name is " +name+ ".");
console.log("I am "+age+" years old.");
console.log("I am from "+city+".");

//task2//
let username =prompt("please enter your name:"); 

alert("welcome!");

let choise = confirm("do you want to learn javascript" )
if(choise){
    alert("great choise!");
}
else{
    alert("no problem!");
}

//task3//
let string ="hello world";
let number =100;
let boolean = true;
let Undefined = undefined;
let Null = null;
console.log("value:"+string+".");
console.log(typeof(string));
console.log(number);
console.log(typeof(number));
console.log(boolean);
console.log(typeof(boolean));
console.log(Undefined);
console.log(typeof(Undefined));
console.log(Null);
console.log(typeof(Null));

//task4//
let colors=["Green", "White","Red","Yellow", "Black","Voilet"]
console.log("First color: " + colors[0]);
console.log("Last color: " + colors[5]);
console.log("Total colors " + colors.length);
console.log(colors);

//Task5//
let subject=["tamil", "social science", "english", "maths", "science" ]
let index = prompt("Enter index number (0 to 4):");
console.log("Subject:" + subject[index]);

//task6//
let student={
    name:"ajay",
    age:23,
    course:"B.tech",
    skills:["HTmL", "CSS", "python"]

};
console.log("Student name:" + student.name);
console.log("Second skill:" + student.skills[1]);
console.log("Course:" + student.course);

//task7//
let product ={
     name:"laptop",
     price:4500,
     category:"electronics",
     instock:true
     
};
console.log("Product Name:" + product.name );
console.log("Price:" + product.price);
if (product.instock){
    console.log("Available: Yes");
}
else{
    console.log("Out of stock");
}

//task8//
let fruits={
    tropical:["mango","pineapple"],
    berries:["strawberry","blueberry"],
    citrus:["orange","lemon"]
}
console.log("-"+fruits.berries[1]);
console.log("-"+fruits.tropical[0]);
console.log("-"+fruits.citrus[1]);
console.log("Total Categories:"+ Object.keys(fruits).length);



