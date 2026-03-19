// Basic Functions //
// task 1 //
function sayHello() {
    console.log("Hello World");    
}
sayHello();
 
// task 2 //
function Welcome(name) {
    console.log("Welcome" + name);
}
Welcome("Anil");

// task 3 //
function add(a, b) {
    return a + b;
}
console.log(add(10, 4));

// task 4 //
function checkEvenOdd(num) {
    if (num % 2===0){
        return "Even";
    }else {
        return "Odd";
    }
}
console.log(checkEvenOdd(9));

// task 5 //
function square(num) {
    return num * num;
}
console.log(square(8));

// task 6 //
function largest(a, b, c) {
    return Math.max(a, b, c);
}
console.log(largest(15, 35, 25));

// task 7 //
function showage(age = 18) {
    console.log("Age is "+ age);    
}
showage();
showage(25);

// task 8 //
function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("Anil", "Reddy"));
 
// return $ scope //
// task 9 //
function multiply(a, b, c) {
    return a * b * c;
}
console.log(multiply(4, 8, 2));
// task 10 //
function testscope() {
    var x = 10;
    let y = 15;
    const z = 20;
    console.log(x, y, z);
}
testscope();

// task 11 //
function outer() {
    function inner() {
        console.log("Inside inner functions");        
    }
    inner();
}
outer();

// task 12 //
let message = "Hello Global";
function showmessage(){
    console.log(message); 
}
showmessage();

// task 13 //
{
    let a = 5;
} 
console.log(a);
// a is not defined //

// task 14 //
console.log(a);
var a = 10;
// console.log(b);
// let b = 20;

// Functions types //
// task 15 //
const greet = function() {
       console.log("Hello");
};
greet();

// task 16 //
const greetArrow = () => {
    console.log("Hello Arrow");
};
greetArrow();

// task 17 // 
const addNums = (a, b) => a + b;
console.log(addNums(5, 6));

// task 18 // 
const sayHi = function() {
    console.log("Hi");
};
sayHi();

// task 19 // 
const obj = {
    name1 : "Anil",
    normalfunc: function() {
        console.log(this.name1);
    },
    arrowfunc: () => {
        console.log(this.name1);
    }
}
obj.normalfunc();
obj.arrowfunc();

// task 20 // 
(function() {
    console.log("Executed immediately");    
}) ();

// Callback & Higher Order Functions //
// task 21 //
function execute(callback) {
    callback();
}
function sayHello() {
    console.log("Hello from callback");
}
execute(sayHello);

// task 22 //
function calculator(a, b, operation) {
    return operation(a, b);
}
function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }
function mul(a, b) { return a * b; }
console.log(calculator(6, 4, add));
console.log(calculator(6, 4, sub));
console.log(calculator(6, 4, mul));

// task 23 // 
function message1(name, callback) {
    console.log("Hi " + name);
    callback();
}
messages("Anil", function(){
    console.log("Welcome to Javascript!");
});

// task 24 //
function delay(callback, time) {
    setTimeout(callback, time);
}
delay(() => {
    console.log("Executed after 2 seconds");
}, 2000);

// task 25 //
function customMap(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
       result.push(callback(arr[i]));
    }
    return result;
}
let nums = [1, 2, 3];
let squared = customMap(nums, x => x * x);
console.log(squared);

// Currying // 
// task 26 // 
function add(a) {
    return function(b){
        return function(c){
            return a + b + c;
        };
    };
}
console.log(add(1)(2)(3));

// task 27 // 
const multiply1 = a => b => c => a * b * c;
console.log(multiply(2), (3), (4));

// task 28 //
constgreet = a => b => c => `${a} ${b}, ${c}`;
console.log(greet ("Hello"),("John"),("Good Morning"));

// Generator Functions //
// task 29 // 
function* messages() {
    yield "First Message";
     yield "Second Message";
      yield "Third Message";
} 
const gen = messages();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

// task 30 //
function* numbers() {
    yield 1;
    yield 2;
    yield 3;
}

for (let num of numbers()) {
    console.log(num);
}

// task 31 //
function* infinite() {
    let i = 1; 
while (true) {
    yield i++;
}
}
const genNum = infinite();
console.log(genNum.next().value);
console.log(genNum.next().value);
console.log(genNum.next().value);

// Spread Operator //
// task 32 // 
let arr1 = [1, 2];
let arr2 = [3, 4];
let merged = [...arr1, ...arr2];
console.log(merged);

// task 33 // 
let person = { name2 : "Anil", age: 22};
let newperson = { ...person, age: 25};
console.log(newperson);

// task 34 // 
let a1 = [1, 2];
let b = [3, 4];
let result = [...a1, ...b, 5,6];
console.log(result);

// task 35 // 
function sum(...nums) {
    return nums.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4));

// task 36 // 
function show(first, ...rest) {
    console.log("first:", first);
    console.log("Others:", rest);
}
show(1, 2, 3, 4);

// task 37 // 
function findMax(...nums) {
    return Math.max(...nums);
}
console.log(findMax(10, 20, 5, 50));

// task 38 // 
let day = 3;
switch(day) {
    case 1: console.log("Sunday"); break;
    case 2: console.log("Monday"); break;
    case 3: console.log("Tuesday"); break;
    case 4: console.log("Wednesday"); break;
    case 5: console.log("Thursday"); break;
    case 6: console.log("Friday"); break;
    case 7: console.log("Saturday"); break;
    default: console.log("Invalid");
} 

// task 39 // 
function calc(a, b, op) {
    switch(op) {
        case '+': return a + b;
         case '-': return a - b;
          case '*': return a * b;
           case '/': return a / b;
            default: return 'Invalid';
    }
}
    console.log(calc(10, 5, '+'));

// task 40 //
let marks = 82;
switch(true) {
    case (marks >= 90):
        console.log("A");
        break;
        case (marks >= 75):
        console.log("B");
        break;
        case (marks >= 50):
        console.log("C");
        break;
        default:
            console.log("Fail");
}    

