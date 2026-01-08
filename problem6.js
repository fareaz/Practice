// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

const input = [1, 2, 3, 4]

function sumArr(a){
  let sum = 0
  for( let i = 0 ; i < a.length ; i++){
    sum = sum + a[i]
  }
  return sum
}
const result =sumArr(input)
console.log(result)