ishalwa=false;

function WaitInQueue(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(ishalwa){
                resolve('Buy 1/2 kg');
            }
            else{
                reject('halwa finish');
            }
        },1000);

});

}


async function BuyHalwa(){
    try{
let result=await WaitInQueue();
console.log(result);}
catch(error){
    console.log("halwa over");
}
}


BuyHalwa();

