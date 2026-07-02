let n=31;
let prime=true;

for(let i=2;i<=n**0.5;i++){
    if(n%i==0){
        prime=false;
        break;
    }
}
if(prime){
    console.log(n, "is a prime number");
}
else console.log(n,"is not a Prime Number");