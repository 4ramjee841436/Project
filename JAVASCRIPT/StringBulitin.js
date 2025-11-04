let s="ramjee";
console.log(s.toUpperCase());

let r="Ramjee";
console.log(r.toLowerCase());

// slice method
let s1="RamjeeUpadhyay";
console.log(s1.slice(2,8));  // (start index,last index-1)

// split method
let s2="Giet University";
console.log(s2.split(" "));

let arr=["Ramjee ",175,"Giet University",8.2];
console.log(arr);

// for each loop
for( const ele of arr){
    console.log(ele);
}