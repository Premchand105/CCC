function add(a, b){
    return a+b;
}

function sub(a, b){
    return a-b;
}

function multiply(a, b){
    return a*b;
}

function divide(a, b){
    return a/b;
}

const fact=(n)=>{
    let res=1;
    for(let i=2;i<=n;i++){
        res*=i;
    }
    return res;
}

console.log(3,"+",5,"=",add(3, 5));
console.log(3,"-",5,"=",sub(3, 5));
console.log(3,"*",5,"=",multiply(3, 5));
console.log(3,"/",5,"=",divide(3, 5));
console.log(5, "! =", fact(5));