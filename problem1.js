// Write a function that takes a string and returns it reversed.
// Example:
// Input: "hello"
// Output: "olleh"

const input = "hello"
function rev(a){
  let result = ""
  for(let i = a.length-1; i >=0 ; i-- ){
    result +=a[i]
  }
  return result
}
const result = rev(input)
console.log(result)