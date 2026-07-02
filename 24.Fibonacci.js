let a=0;
let b=1;
console.log("Fibonacci Series :");
console.log(a+"\n"+b);
for(let i=1;i<=5;i++){
    let c=a+b;
    a=b;
    b=c;
    console.log(c);
}