let arr=[2,3,4,12,34,5,11.5,-21,11];
console.log(arr);
let brr=arr.sort();// it will not work for negative numbers and decimal number
console .log(brr);// by default sort method sort array elemet in ascending order but as starting from 10 it consider first digit only so 111.5 comes before 21

// for decreasing order sorting
let crr = arr.sort(function(a, b) {
    return b - a;
    // crr= arr.sort((a,b)=>b-a); arrow function also can be used for same purpose 
});
console.log(crr);
// for increasing order sorting
let drr= arr.sort(function(a,b){
    return a-b;

});
console.log(drr);
