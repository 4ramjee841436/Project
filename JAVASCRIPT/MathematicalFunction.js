console.log(Math.sqrt(21));
console.log(Math.max(2,15,23,34,175));

console.log(Math.round(5.5));
console.log(Math.pow(3,3.6)); // we can give any data types 
console.log(Math.log10(1000));// logarithmic base 

console.log(Math.floor(-4.3)); // it return first smallest integer value
console.log(Math.ceil(4.3)); // it return first largest integer value

console.log(Math.random()); // it will give random value between 0 and 1 excluding 1 and 0

// to get random number between 0 t0 9
const randomNumber = Math.floor(Math.random() * 11); // Generates a number between 0 and 9
console.log("Random number between 0 and 9:", randomNumber);

// to get random number between -10 to 10 including both
const randomNumber1 = Math.floor(Math.random() * 21) - 10; // Generates a number between -10 and 10
console.log("Random number between -10 and 10:", randomNumber1);

