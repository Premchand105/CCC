// length
// toUpperCase()
// toLowerCase()
// includes()
// split()
// join()

let str="Premchand";
str=str.toUpperCase();
let n=str.length;
console.log(n);
let rev="";
for(let i=n-1;i>=0;i--){
    rev+=str[i];
}
console.log(rev);
if(rev==str){
    console.log(str,"is a Palindrome");
}
else console.log(str,"is not a Palindrome");