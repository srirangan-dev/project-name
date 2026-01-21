//json

let user={
    name:'sri',
    age:20,
    salary:1000,
}

console.log(JSON.stringify(user));
console.log( typeof JSON.stringify(user));


let a='{"name":"sri", "age":23}';
console.log(JSON.parse(a));
console.log( typeof JSON.parse(a));

