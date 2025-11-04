// Reduce method ek array ke elements ko reduce krke ek single value bnata hai based on a condition jo hum provide krte hai .

let arr=[2,3,-5,-8,-11,9,21,-75,50];
console.log(arr);
let x= arr.reduce(function(a,b){
    return a+b;
});
console.log(x);// sum of all elements in array