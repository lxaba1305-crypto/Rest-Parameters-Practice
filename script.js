//Activity: Rest Parameters Practice
//Task 1

function sum (...numbers) {
  return numbers.reduce((acc, number) => acc + number, 0);
}

console.log(sum(1, 2, 3)); // Output: 6
console.log(sum(4, 5));    // Output: 9
console.log(sum(10));      // Output: 10
console.log(sum());        // Output: 0

//Task 2

function logAll(...args) {
  args.forEach(arg => console.log(arg));
}

logAll('Hello', 'World', 123, { name: 'Alice' }); 
// Output:
// Hello
// World
// 123
// { name: 'Alice' }

//Task 3

function filterEvens(...numbers) {
return numbers.filter(num => num % 2 === 0);
}

console.log(filterEvens(1, 2, 3, 4, 5, 6)); // Output: [2, 4, 6]
console.log(filterEvens(7, 8, 9)); // Output: [8]
console.log(filterEvens(10, 11, 12)); // Output: [10, 12]

//Task 4

function mergeArrays(...arrays) {
return arrays.reduce((merged, array) => merged.concat(array), []);
}

console.log(mergeArrays([1, 2], [3, 4], [5])); // Output: [1, 2, 3, 4, 5]
console.log(mergeArrays(['a', 'b'], ['c'])); // Output: ['a', 'b', 'c']
console.log(mergeArrays([true, false], [false])); // Output: [true, false, false]