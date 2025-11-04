// Filter method ek array ke elements ko filter krke ek naya array bnata hai based on a condition jo hum provide krte hai . 

let arr=[2,3,7,,-5,-9,11,-21,20,12,172];
console.log(arr);
// filter method k andar hum ek call back function pass kete hai jo element wise array ke upeer call hotaa hai
let brr= arr.filter(function(ele){
    return ele*ele>50;
});
console.log(brr);
function fun(ele){
    if(ele%2 ==0) return true;
    else return false;
}

// print even or odd numbers from array
let crr= arr.filter(fun);
console.log(crr);// print even numbers because fun function return true for even numbers !

// short cut method for filter function
let drr=arr.filter(function(ele){
    if(ele>10) return true;// drr= arr.filter(ele=>(ele>10)? true:false));
    else return false;
    // drr= arr.filter((ele)=>{ return ele%2==0});
});
console.log(drr);// print numbers greater than 10 
