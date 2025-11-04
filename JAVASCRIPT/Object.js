// Object:-> Object is kind of like map/dictionary where we have key value pairs

// Creating an Object
let person={
    name:"Sunny",
    age:22,
    hobbies:["Coding","Playing","Watching Movies"],
    isAdult:true 
};
console.log(person);
console.log(person['name']);// it print the name of person
console.log(person.age);// it print teh age of person
person['age']=30;// it will update person age
console.log('New age is:' + person['age']);


// for in loop
for(let key in person){
    // if(Object.hasOwnProperty.call(person,key)){
    //     console.log(key  + ':'+ person[key]);
    // }
    console.log(key,person[key]);
}