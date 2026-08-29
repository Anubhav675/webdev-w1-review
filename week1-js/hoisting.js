// // 1.
// function cube(x) {
//   return x * x * x;
// }
const cube = x => x*x*x;
console.log("Cube: ", cube(5));

// // 2.
// function fullName(first, last) {
//   return first + " " + last;
// }
const fullName = (first, last) => first + " " + last;
console.log("Name: ",fullName("Anubhav", "Dahal"));

// 3.
// function power(base, exp) {
//   if (exp === 0) {
//     return 1;
//   }
//   return base * power(base, exp - 1);
// }
const power = (base, exp) => {
    if (exp === 0) {return 1; };
    return base * power(base, exp - 1);
};
console.log("when exp is 0: ", power(2, 0));
console.log("exp: ", power(5, 2));


// 4.
// function sumCubes(numbers) {
//   let total = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     total = total + cube(numbers[i]);
//   }
//   return total;

// }

const sumCubes = (numbers) => {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = total + cube(numbers[i]);
    }   
    return total;
};
console.log("sum of cubes: ", sumCubes([1, 2, 3]));