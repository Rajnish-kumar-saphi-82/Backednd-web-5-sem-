//1. Variables(let , var, const)

const name = "Rajnish";
let age = 21;
age = 24;

var city = "Janakpur";
var city ="Kathmandu";
city ="Lalitpur";


//2. Hoisting

console.log(country);  //undefined

if(true){
    var country = "Nepal";
}
console.log(country); // Nepal


//3. datatypes

const stringVar = "Rajnish Kumar";
const numberVar = 42;
const booleanVar = true;
const nullVar = null;
const undefinedVar = undefined;
const symbol1 = Symbol("Ram");
const symbol2 = Symbol("Ram");

console.log(symbol1 == symbol2);  //false


//4. == vs ===


console.log(5 == "5" );
console.log(5 === "5");

//5. Array Operations

array=[1,2,3,4];
array.push(5);  // add end
array.unshift(0); // add start
array.pop();  //remove end
array.shift();  //remove first


//6. Loops
//Types


for(let i=0; i<array.length;i++){
    console.log(array.length);
    break;
}   //classic

for(let index in array){
    console.log(index);
}
       //index

for(let value of array);   //value best

//object
var person={
    firstname:"Rajnish",
    lastname:"Saphi"
};

console.log(person.firstname);
console.log(person['lastname']);



//Null safety

console.log(person.detail ?? "No details available");
console.log(person.detail || "No details available");

const check =0;

console.log(check ?? "Value is null or defined");
console.log(check || "Value is falsy");


//10. Destructuring
var hobbies = ["reading","traveling","codinng"] 
cityName ="Kathmandu"
countryName="Nepal"

console.log(hobbies, cityName, countryName);

//11 Student Task
// Output:
// Rajnish 67.5
// Ram 65
// Overall Average: 66.25
// 🧪 Practice:
// Add 1 more student
// Find highest average



const students = [
    {name: "Rajnish", marks: [60,70]},  
    {name: "Ram", marks: [60,70]}
];

students.push({name: "Sita", marks: [75,80]});


students.forEach (student => {
    const avg = (student.marks[0] + student.marks[1]) /2;
    console.log(student.name, avg);
});

let totalAverages = 0;
students.forEach(student => {
    const avg = (student.marks[0] + student.marks[1]) /2;
});

const overallAverage = totalAverages / students.length;
console.log("Overall Average:", overallAverage);

let highest = -1;
let topName = "";

students.forEach(student => {
    const avg = (student.marks[0] + student.marks[1])/2;
    if(avg > highest){
        highest = avg;
        topName = student.name;
    }
});

console.log("Hoghest average:", topName, highest);


//functions

// variableFunction();



console.log(ret2);
