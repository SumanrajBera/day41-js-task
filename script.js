// Write a higher-order function runTwice(fn) that takes another function and executes it two times.

function runTwice(fn){
    fn()
    fn()
}

runTwice(function() {console.log("Function running");
})

// Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

function pureFun(num) {
    console.log(num+5)
}

let globVar = 10
function impureFun(num) {
    globVar+=num;
    console.log(globVar);
}

pureFun(10)
pureFun(10)
pureFun(10)

impureFun(10)
impureFun(10)
impureFun(10)

// Write a function that uses object destructuring inside parameters to extract and print name and age.

function destructuring({name, age}) {
    console.log(`Name: ${name} and Age: ${age}`)
}

destructuring({name: "Sumanraj", age: 20})

// Demonstrate the difference between normal function and arrow function when used as object methods (the this issue).

let diffThis = {
    name: "Sumanraj",
    normalFun: function () {
        console.log("Name using this in normal function:", this.name)
    },
    arrow: () => {
        console.log("Name using this in arrow function:", this.name)
    }
}

diffThis.normalFun()
diffThis.arrow()

// Given an array of numbers, use map() to create a new array where each number is squared.

let arr = [1,2,3,4]
console.log("New array squared:",arr.map((el) => el*el))

// Use filter() to get only even numbers from an array.
console.log("Array with only even numbers:", arr.filter((el) => el%2 === 0))

// Use reduce() to find the total salary from an array of numbers [1000, 2000, 3000].

let nums = [1000, 2000, 3000];
console.log("Reduced from array [1000, 2000, 3000]:", nums.reduce((ac, el) => ac+el, 0))

// Create an array of names and use some() and every() to test a condition (e.g., all names longer than 3 chars).
let names = ["Harsh", "Sam", "Sunil", "Karab"];

console.log("All names are above 3 chars:", names.every((el) => el.length > 3))

console.log("Some names are above 3 chars:", names.some((el) => el.length > 3))

// Create an object user and test the behavior of Object.freeze() and Object.seal() by adding/changing keys.
const newObj = {
    name: "Sumanraj"
}

Object.freeze(newObj)
newObj.name = "Hello"
newObj.age = 10
console.log("After Freeze() object properties can't be changed:",newObj)


const anObj = {
    name: "Sumanraj"
}
Object.seal(anObj)
anObj.name = "Sam"
console.log("After seal() object properties can be changed but everything else is like freeze():",anObj)

// Create a nested object (user → address → city) and access the city name inside it.

let nestedObj = {
    user: {
        name: "Sumra",
        address: {
            city: "Mumbai"
        }
    }
}

console.log(`Optional chaining with nested objects: ${nestedObj?.user?.address?.city}`)