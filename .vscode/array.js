// let veg=new Array();
// console.log(typeof veg);

// veg=['carrot','tomato','beetroot',true,null,undefined,23,{name:'sri',age:90},function add(a,b){
//     return a+b;
// }];

// //index value starts from 0 to infinity:
// console.log(veg[1]);
// console.log(veg[2]);
// console.log(veg[3]);
// console.log(veg[4]);
// console.log(veg[7].name);
// console.log(veg[8] (5,5));





let a=['a','b','c'];
//// add element at index
a[3]='d';
console.log(a);

//last
a.push('e');
console.log(a);



//first
a.unshift('1');

console.log(a);
//it delete last element
a.pop();
console.log(a);

//it delete first element

a.shift();
console.log(a);

for(b in a){
    
    console.log(a[b]);
    // console.log(b);
} 

 console.log(a.length);



