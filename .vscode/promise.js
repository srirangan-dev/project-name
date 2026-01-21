ishalwa=true;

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


function BuyHalwa(){
    WaitInQueue().then((message)=>
    {
        console.log(message);
})

.catch((error)=>{
console.log(error);

})

.finally(()=>{
console.log('Go Home');


})

}


BuyHalwa();
console.log('sri');
