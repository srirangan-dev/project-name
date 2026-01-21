
//object
let user={
    
    display :function(n){
        console.log(n*2);
    }
}




//classes
class User {
    _name;
    age;

    constructor(name,age){
this._name=name;
this.age=age;
    }

    display(){
        console.log('Name:',this._name);
        console.log('age:',this.age);

    }

    //get method
    get name(){
        return "Name:"+this._name;
    }

    //set method

    set name(name){
        if(name=='Code io'){
        this._name=name;}

        else{
            this._name=name;
        }
    }


}

let a=new User('sri',23);

console.log(a);
console.log(typeof a);
user.display(3);

a.name='Code'
console.log(a.name);
console.log(a.name);
