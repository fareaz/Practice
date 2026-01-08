// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

const input = [1, 2, 2, 3, 4, 4]

function removeDN(a){
  let arr = []
  for(let i =0 ; i< a.length; i++){
    if(!arr.includes(a[i])){
      arr.push((a[i]))
    }
  }
  return arr
}
const result = removeDN(input)
console.log(result)
