let user={
    name:'sri',
    age:30,

};

// a.name='hhh';

// console.log(a);


  console.log('no' in user);

for(key in user){
    console.log(key,':',user[key]);
}  

// let b=a;

// console.log(a,b);
// // console.log(a,b);
// b.name='mani'
// b.age=90;
//  console.log(a,b);

//***garbage collection:***
let b={
    name:'ddd',
    no:40,
}

console.log(b);

b=null;

console.log(b);

//trivia



