let set=new Set();
console.log(set);
console.log(typeof set);


set.add('sri');
set.add('sam')
    .add('ram')
    .add('sri')
    .add(1);
 console.log(set);

 set.delete('sri');
 console.log(set);

 console.log(set.has('ram'));
 console.log(set.size);

 for(key of set){
    console.log(key);
 }


 

  