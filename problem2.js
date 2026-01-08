// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

const input ="programming"

function countVowels(a){
  let vowels = "aeiou"
  let count = 0 

  for(let i=0; i < a.length ; i++){
    if(vowels.includes(a[i])){
      count++
    }
  }
 return count
}
const result = countVowels(input)
console.log(result)