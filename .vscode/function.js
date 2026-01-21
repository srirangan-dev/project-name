// let a=30;
// let b=30;
// let c;

// function sum(a,b){
//    c=a+b;
//    return c;

// }

//  console.log(sum(a,b));
//  console.log(typeof sum(a,b));

// let n=19;


// function oddeven(n){

//     if(n%2==0){
//         return 'even';}

//         console.log('hi');

//         return 'odd';
         
// }

// //function assigning variable

// let c=oddeven(n);

// console.log(c);

// //arrow function:
// let oddoreven = (n) => n%2==0?'even' :'odd';

// console.log(oddoreven(2));



//call back
function operation(o,a,b){
return o(a,b);

}

let add = (a,b) => a+b; 


function sub(a,b){
    return a-b;
}

console.log(operation(add , 3, 2));

//call back



let mul=(n)=> 5*n;

console.log(mul(6));