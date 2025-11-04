function hello(){
    console.log(" Hello Java Coder!");
}
function Coder(){
    console.log("Welcome to Coding World!");

}

setTimeout(hello,3*1000);// 3  seconds delay
setTimeout(Coder,5*1000);
setTimeout(function(){
    console.log("Aur Bhai Coder all Good!");
},8*1000);
