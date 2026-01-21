 //Inheritence
 class Animal{
    legs;
    tails;

    constructor(legs,tails){
        this.legs=legs;
        this.tails=tails;
    }
    
    
    display(){
        console.log(this.legs);
        console.log(this.tails);
        console.log("Animal display");
    }
}


class Human extends Animal{
    nationality;

    constructor(legs,tails,nationality){
        super(legs,tails);
    this.nationality=nationality;}


    display(){
        console.log(this.legs);
        console.log(this.tails);
        console.log(this.nationality);
        console.log("human display");
    }

 }

 let a=new Animal(2,false);
// a.display();

let b=new Human(4,false,'Indian');

console.log(b);
b.display();
