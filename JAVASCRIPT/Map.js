// map basically agr mujhe ek array se ek aur array bnana hai usi se related with some specific changes respectievly 

// let arr=[1,2,3,4,5];
// console.log(arr);
// let arr2=[];
// for(const ele of arr){
//     arr2.push(ele*2);
// }
// console.log(arr2);
 function twice(x){ // callback function 
    return x*2;
 }
     function square(ele){
        return ele*ele;
     }
let arr=[-1,2,-3,4,-5];
console.log(arr);
// map k andar hum ek call back function pass krte hai jo element wise array ke upar call hotaa hai.
let brr=arr.map(twice);// call back function // map function is used to create a new array from the existing array by performing some operation on each element of the existing array
console.log(brr);

let crr= arr.map(square);// call back square function
console.log(crr);

// short cut method for map function
let drr= arr.map(function(ele){
    return ele*ele*ele;
    // drr=arr.map(ele=>ele*ele*ele);
    // console.log(drr);
});
console.log(drr);