// // =============== 1. Introduction to javascript

// // console.log ("Hello javascript!")

// // let name = "RIMJHIM kumari";
// // console.log("wlecome "+ name)

// // let a = 5;
// // let b = 10;
// // console.log("sun is", a+b)

// // function greet(friedName) {
//   // console.log(`hello ${friedName}, have a grat day!`)
// // }
// // greet("pushpa");

// // ================== 2.Variables and Data Types

// // let age = 25;
// // age = 30;
// // console.log (age);

// // const pi = 3.1416;
// // pi = 4
// // console.log("value of pi;",pi);

// // let name2 = "pushpa"; // STRING
// // let isStudent = true; // BOOLEAN
// // let marks = 89.5; // NUMBER
// // console.log (typeof name2)
// // let x;
// // x = "text";
// // console.log (x)
// // x = 100;
// // console.log (x);

// // ================ 3.Conditional Statements (lf-Else/switch)

// let myage = 18;
// if (myage >= 18) {
// //   console.log("you can vate");
// }
// let num = 5;
// if (num % 2 === 0) {
// //   console.log("Even");
// } else {
// //   console.log("odd");
// }
// let totalMarks = 60;
// if (totalMarks>=90) console.log ("Grade A");
// else if (totalMarks>=75) console.log ("Grade B");
//     else console.log ("Grade C");


// let day =3;
// switch(day){
//     case 1: console.log ("Monday"); break;
//     case 2: console.log ("Tuesday"); break;
//     case 3: console.log ("Wednseday"); break;
//     default: console.log("Invalid day");
// }

//====================== 4.Loops (for,while,do-------while)
// for (let i=1; i <= 5; i++){
    // console.log (i);
// }

// let i =1;
// while (i<=3){
//     console.log ("count:", i);
//     i++;
// }


// let num2 = 5;
// let fact = 1;
// for (let i=1; i <= num2; i++){
//     fact *= i;
// }
// console.log ("Factorial:",fact);


// for (let i=1; i<=5; i++){
//     for (let j =1; j<=3; j++){
// // console.log (`i = ${i}, j = ${j} `);
//     }
// }


//========================= 5. Functions

// function sayHello(){
//     console.log("Hello");
// }
// sayHello();

// function add (a,b){
//     return a+b ;
// }
// console.log(add(4,6));

// const mutiply =(a,b)=>a*b;
// console.log (mutiply (3,5));

// function checkprime(num){ console.log ("car
//     if(num<2)return false ;
// for(let i=2;i<=Math.sqrt(num) ; i++){
// if (num% i===0)return false ;
// }
// return true ;
// }
// console.log (checkprime(7));

//==================== 6.Arrays

// let fruits =["Apple","Banana","Mango"];
// console.log(fruits[1]);

// let numbers=[1,2,3];
// numbers.push(4);
// console.log(numbers);

// let marks=[80,90,100];
// let toal=0;
// for(let m of marks)toal+=m;
// console.log("Average:",toal/marks.length);

// let nums = [1,2,3,4,5];
// let squares=nums.map (n=>n*n);
// console.log (squares);

// //=================================== 7.Objects

// let person={name: "Ravi", age:22};
// console.log (person.name);

// // let car ={
//     brand:"Toyota",
//     model:"Fortuner",
//     start: function(){
// // console.log("car started");
//     }
// };
// car.start();

// let student={
//     name:"Ananya",
//     Subjects:["Math","Science"],
//     marks:{math:90,science:85}
// };
// // console.log(typeof student)
// // console.log(student.marks.math);

// let users = [
//     {id:1, name:"Aman"},
//     {id:2, name:"Neha"},
//     {id:3, name:"Rohit"}
// ];
// // users.forEach(u => console.log(u.name));
    
    
//==================== 11.Operators (Full Detailed List With Signs)

///============= 1.Arithmetic Operators (math) =============.

// let a = 10 + 5 ;        // 15
// let b = 10 - 3 ;        // 7
// let c = 4 * 6 ;         // 24
// let d = 20 / 4 ;        // 5
// let e = 10 % 3 ;         // 1 (remainder)
// let f = 2 ** 3 ;         // 8 (2 to the powe)
// console.log (a,b,c,d,e,f);

//  let price = 199.99 ;
//  let tex = price *0.18 ;
//  let total = price + tex ;
// //  console.log ("Total:", total.toFixed(2)) ;

//========= 2.Assignment Operators
// = (assigns vaiue); += (adds and assigns);

// let x = 5 ;
// console.log (x += 3);     // x = x + 3 -> 8
// console.log((x *= 2));    // x = x * 2 -> 16
// console.log (x **= 2);    // x = x ** 2 -> 256

//============= 3.Comparison Operators

// == loose equality (type coercion allowed),
// === strict equality (type + value),! and
// !== similarly for inequality .

// console.log(5 == "5");      // true (loose) 
// console.log(5 === "5");     // false (strict)
// console.log(10 > 7);        // true
// console.log(5 <= 5);         // true

//================ 4. Logical Operators

// let loggedIn = true, isAdmin = false ;
// console.log(loggedIn && isAdmin);     // false
// console.log(loggedIn || isAdmin);        // true
// console.log(! loggedIn);                    // false

// let user = null;
// let name = user && user.name;     // null
// let dispiay =user || "Guest";     // "Guest"
// console.log(name, dispiay);


//======================= 5.Ternary Operator (Conditional shorthand)
// sign: condition ? exprIfTrue : exprIfFalse ;

// let age = 18 ;
// let canVote = (age >= 18) ? "yes" : "No" ;
// console.log(canVote);

// let score = 85 ;
// let grade = (score > 90) ? "A+" : (score) ;
// console.log(grade) ;

//====================== 6. Unary Operators 

// signs:++ (increment), -- decrement(prefix/postfix),
// unary + converts to number ,unary - negates ,

// let n = 5 ;peof "hello") ;  //"string"
// let obj = {a:1,b:2};
// delete obj.a ;          // removes property 'a'
// console.log (obj);      // {b:2}
// console.log(++n);     // 6 (prefix)
// n =5 ;
// console.log(n++) ;    // 5 (postfix, then n b)
// console.log(ty

// console.log(void 0);       // undefined  

// ====================== 7. Spread and Rest (Ellipsis)

// Spread in array
let arr1 = [1, 2] ;
let arr2 = [...arr1, 3, 4] ;    // [1,2,3,4,]
//Rest in function
function sum(...nums){
    return nums.reduce((s,n) => s+n, 0);
}
console.log(sum(1, 2, 3)) ;   // 6

let a = {x:1};
let b = {...a, y:2};      //{x:1, y:2}




















