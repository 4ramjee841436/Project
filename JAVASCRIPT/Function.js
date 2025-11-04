// let n= 10;
// for(let i=1;i<=n;i++){
//     console.log(i);
// }

// Function print numbers
// function OnetoN(n){
//     for(let i=1;i<=n;i++){
//         console.log(i);
//     }
// }
// OnetoN(10);

//Function print sum of n numbers
function SumofN(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum+=i;
    }
    return sum;
}

 const result=SumofN(15);
 console.log("Sum of first 15 numbers is:: ", result); 