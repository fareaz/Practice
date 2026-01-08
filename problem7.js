// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.git add .


// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

const input = [1, 2, 3, 4, 5, 6]
function evenNum(a){
   const result = a.filter(num => num % 2 === 0)
   return result
}
const result = evenNum(input)
console.log(result)