let n=250;
let rev=0;

while(n>0){
    let r=n%10;
    rev=rev*10+r;
    n=Math.floor(n/10);
}
console.log(rev)