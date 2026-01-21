let a={
    name:'sri',
    age:39
}
console.log(a);

//constructor and new key word

function User(a,b){
    this.name=a;
    this.age=b;

    this.no= function(){
        return 23;
    }

    }

    let b=new User('goms',33);
    let c=new User('siva',90);
    console.log(b,c);
    console.log (typeof b);

    console.log(c.no());

    trivia

    function Admin(){
        this.a=20;
        this.b=30

        this.add=function(c){
            return this.a+this.b+c;        }



    }

    let sum=new Admin();

    console.log(sum.add(4));