let x = Number("123") + 7;
console.log(x)
function check(value) {
    if (!value) {
     return "Invalid"   
    }
}
for (let 1 = 1; i <= 10; i++) {
    if (i % 2 === 0) continue 
        console.log(i); 
}
let arr = [1, 2, 3, 4, 5];

let even = arr.filter(num => num % 2 === 0);

console.log(even);
let a = [1,2,3];
let b = [4,5,6];

let merged = [...a, ...b];

console.log(merged);
function getDay(num) {
  switch(num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}
let arr = ["a", "ab", "abc"];

let lengths = arr.map(str => str.length);

console.log(lengths);
function check(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
}
const square = num => num * num;

console.log(square(5));
function getPerson({name, age}) {
  return ${name} is ${age} years old;
}
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
function getPromise() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
function max(arr) {
  return Math.max(...arr);
}
function getKeys(obj) {
  return Object.keys(obj);
}
function splitWords(str) {
  return str.split(" ");
}

console.log("1) forEach executes a function for each array element and cannot use break or continue. for...of is a loop for iterable objects and supports break and continue.");

console.log("2) Hoisting moves declarations to the top of scope. var is initialized as undefined, while let and const remain in the Temporal Dead Zone until declared.");

console.log("3) == compares values with type coercion. === compares both value and type without coercion.");

console.log("4) try-catch handles errors. In async operations, it prevents crashes when await throws an error.");

console.log("5) Type conversion is explicit like Number('5'). Coercion is automatic like '5' * 2.");
