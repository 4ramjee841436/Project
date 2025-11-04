console.log("Hello Java Coders!");
let x= document.querySelector("h2");
x.style.color="purple";
// console.log(x);
/// x.style.wordSpacing="20px";
setTimeout(function(){
     x.innerHTML="Welcome to the world of JavaScript!";// changes the text inside the tag
     x.style.color="green";
         x.style.backgroundColor="red";
        
;

},4*1000);
let y= document.querySelector("h1");
setTimeout(function(){
    y.innerHTML="Hello Ramjee Upadhyay as a Full stack Developer!";
    y.style.color="blue";
    y.style.backgroundColor="yellow"
},2*1000);

// EvenListner hmko event pe kaam krne k liye use krte hai
y.addEventListener("click",function(){
    y.style.color="green";
    x.innerHTML="yes Boss! you are a great Coder!";// change the text inside the tag 
});




