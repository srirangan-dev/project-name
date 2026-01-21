//facltorial

// let fact=1;
// let n=5;
// for(let i=1;i<=n;i++){
//     fact*=i;
// }
// console.log(fact);

let n=5;
let i=1;
let fact=1;

while(i<=n){
    fact*=i;
    i++;
} 
console.log(fact);


//sum of n numbers

let sum=0;
let num=5;

for(let i=1;i<=num;i++){
    if(i%2!=0){ 
        continue;}
        sum+=i;
    
    }
    console.log(sum); 