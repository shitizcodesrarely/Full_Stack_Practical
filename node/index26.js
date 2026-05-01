function myOrder(){
    return new Promise((resolve,reject)=>{
        let restrauntOpen=true;
        setTimeout(()=>{
            if(restrauntOpen){
                resolve("your food will be ready 3 seconds");
            }else{
                reject("sorry we cant serve food today");
            }
        });
    });
}
myOrder().then(message=>console.log(message)).catch(error=>console.log(error));