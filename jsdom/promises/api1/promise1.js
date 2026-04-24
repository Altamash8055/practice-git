//createing promise

const promiseOne=new Promise(function(resolve,reject){
    //Do an async task
    //DB calls ,cryptography ,network(api)
    setTimeout(function(){
      
        console.log('Async task is complete')
        resolve()

},1000)

})

//connect then with resolve by resolve()

promiseOne.then(function(){
    console.log('promise consumed')
})

// const 

new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log('async task 2')
        resolve();
    },2000)
}).then(function(){
    console.log('async 2 is resolved');
    
})

//.........

const promiseThree=new Promise(function(resolve,reject){
    setTimeout(()=>{
        console.log('async task 3')
        resolve({username:"chai",pass:123})
    },3000)

})

promiseThree.then(function(user){
    console.log(user)

})

//promise 4 using chaining (.then .then) , error handling

const promiseFour=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let errored=true;
        if(!errored){
          console.log('async task 4 ')
          resolve({name:"ash",age:21})
        }else{
            reject("error:something went to wrong")
    }
       
    },4000)
})
//chaining

promiseFour
.then((user)=>{
 console.log(user)
 return user.name
}).then((name)=>{
    console.log(name)
}).catch((error)=>{
    console.log(error);  
}).finally(()=>{
    console.log('The promise either resolved or rejected')
})

//...............Promise ek Object hai

const promiseFive=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let error=false;
        if(!error){
          console.log('async task 5')
          resolve({name:"sayyed",age:21})
        }else{
            reject("error:something went to wrong")
        }
       
    },5000)
})

//async await direct error handle nhi kar sakte wo use karte hai catch ka 

async function consumePromiseFive(){
    try {
        const response=await promiseFive
        console.log(response)
        
    } catch (error) {
        console.log(error)
    }
   
}

consumePromiseFive()


//....................................................

// async function getAllUsers() {
//     try {
//         const response=await fetch('https://randomuser.me/api/')
       
//         const data=await response.json()
//         console.log(data)
        
//     } catch (error) {
//         console.log(error)
        
//     }
// }

// getAllUsers()

//............................................

async function getAllUsers() {

    
 setTimeout(async()=>{
    try {
        const response=await fetch('https://randomuser.me/api/')
       
        const data=await response.json()
        console.log(data)
        
    } catch (error) {
        console.log(error)
        
    }

},6000)
    
}

getAllUsers()


//...........using fetch then ...................................


// fetch('https://randomuser.me/api/')
// .then((response)=>{
//    return response.json()
// })
// .then((data)=>{
//     console.log(data)
// })