//5=>0+1+2+3+4+5


function add(n){
    if(n==1){
    return 1;}
    else{
   return n+add(n-1);
    }
}

console.log(add(5));


function fact(n){

    if(n==1){
        return 1;}
 
   return n*fact(n-1);
    
}

console.log(fact(5));