// // Regular function
// function sayHello() {
//     return "Hello, world!";
// }

const greetings = () => "Hello, world!";
console.log(greetings());

// // Regular function
// function double(x) {
//     return x * 2;
// }

const double = x => x * 2;
console.log(double(4));

// // Regular function
// function add(x, y) {
//     return x + y;
// }

const add = (x, y) => x + y;
console.log(add(1, 33));

// Regular function
// const person = {
//     name: "Alice",
//     sayHi: function() {
//         return "Hi, " + this.name + "!";
//     }
// };

const person = {
    name: "Alice",
    sayHi: () => "Hi, " + person.name + "!"
}

console.log(person.sayHi()); 
// const numbers = [1, 2, 3, 4, 5];

// const doubled = [];
// numbers.forEach(function(num) {
//   doubled.push(num * 2);
// });

const numbers = [1, 2, 3, 4, 5];
const doubledArrow = [];
numbers.forEach(num => {
  doubledArrow.push(num * 2);
});

console.log(doubledArrow);
