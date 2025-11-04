
// let student={
//     name: "John",
//     age: 20,
//     grade: "A",
//     greet: function(){
//         console.log("Hello "+this.name);
       
//     }
    
// }

// console.log(student);
// console.log(student.greet())


// Array of functions:-
// const arr=[
//    function(a,b){
//     return a+b;
//    },
//     function(a,b){
//         return a*b;
//     },
//     function(a,b){
//         return a**b;
//     }
// ];
// console.log("Array of functions:")
// let ans=arr[0];
// console.log(ans(2,4));


// 



// console.log("Start the Script:");
// function setgame(){
//     console.log("Aree Bhai Ye to Wait krwa Diyaaa!");
// }
// setTimeout(setgame,5000);
// console.log("Ye kya ho rha hai!!");




// preomises

// let promis1= new Promise((reject,resolve)=>{
//     console.log("resolve",1000,"First");
// });

// let promis2= new Promise((reject,resolve)=>{
//     console.log("resolve",2000,"Second");
// });

// let promis3= new Promise((reject,resolve)=>{
//     console.log("resolve",4000,"Third");
// });

// Promise.all([promis1,promis2,promis3]). then((value)=>
// {
//     console.log(value);

// }).catch((error)=>{
//     console.error(error);
// });



// Async Await

// function resolveAfter3seconds(){}

// async function name(params) {
//     setTimeout(()=>{
//         console.log(" Waoo Async function is working fine");
//     },3000);
// }
// name();

// fetch api

// fetch("https://jsonplaceholder.typicode.com/todos/2")
// .then(Response=>Response.json())
// .then(data=>console.log(data))
// .catch(error=>console.log("Error is ",error));


// Get Request

// async function getData(){
//     let response=await fetch('https://jsonplaceholder.typicode.com/posts/1/comments');
//     //parse json - async
//     let data= await response.json();
//     console.log(data);
// }
// getData();

// post api


async function getData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
}

getData();

