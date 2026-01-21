let map=new Map();

console.log(map);
console.log(typeof map);

//value add

map.set(1,'sri')
map.set(2,'mani')
    .set(3,'san');
map.set(4,'sandy');


console.log(map);

console.log(map.get(4));
console.log(map.has(2));


//delete particular value
map.delete(3);
console.log(map);

//delete all data
// map.clear();
// console.log(map);

// //size
// console.log(map.size);

//loop 

for(key of map){
    console.log(key);
}
