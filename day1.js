//variable types
//let const var

const name ="Rajnish";
let age =21;
age =24;

var city ="Janakpur";
var city ="Kathmandu";
city ="Lalitpur";

console.log(name, age, city);



//Hosting
console.log(country);

if(true){
    let firstname ="Rajnish";
    const lastname = "Saphi";
    var country ="Nepal";

    console.log(firstname, lastname, country);
}

console.log(country);




//common data types

const stringVar = "Rajnish Kumar"; 
const numberVar = 42;
const booleanVar = true;
const nullVar = null;
const undefinedVar = undefined;
const symbol1 = Symbol("Ram");
const symbol2 = Symbol("Ram");

console.log(symbol1==symbol2);

console.log(stringVar, typeof stringVar);
console.log(numberVar, typeof numberVar);
console.log(booleanVar, typeof booleanVar);
console.log(nullVar, typeof nullVar);
console.log(undefinedVar, typeof undefinedVar);
console.log(symbol1, typeof symbol1);


//=, ==, ===
const num1 =5;
const num2 ="5";

console.log(num1==num2);
console.log(num1===num2);


//collection/list
const array =[1,2,3,"four", true, null];

array.push(5);
array.unshift(0);
console.log(array);

array.pop();
array.pop();
array.shift();
console.log(array);



//iteration

for(let i =0; i< array.length; i++){
    console.log(array[i]);
}

for(let index in array){
    console.log(index,array[index]);
}

for(let value of array){
    console.log(value);
}


//object

const person ={
    firstname:"Rajnish",
    lastname:"Saphi",
    hoobies:["reading", "traveling"],
    address:{
        city:"Kathmandu",
        country:"Nepal",
        location:[23.342423]
    }
};

console.log(person);
console.log(person.firstname);
console.log(person['lastname']);

person.age =26;
person.hoobies.push("coding");


//EXCEPTION

console.log(person.detail);


//nullable /fallback
console.log(person.detail ??"No details available");
console.log(person.detail ||"No details available");


const check =0;
console.log(check ?? "Value is null or defined");
console.log(check || "Value is falsy");


//nullable chaining

console.log(person.detail?.id);
console.log(person.detail?.id?.number);

console.log(person.details?.id ?? "N/A");


//destructuring
const { hoobies, address: {city: cityName, country: countryName} } = person;
console.log(hoobies, cityName, countryName);

const {firstname: fname, lastname: lname} = person;
console.log(fname, lname);






//Task
//create array of students , find average marks of each student
//and print name and average marks
//also print the avrage marks of all students

const students = [
    { name: "Rajnish", marks: [50,60,70,90] },
    { name: "Ram", marks: [50,80,70,60] }
];

let totalMarksAll = 0;
let count = 0;

for (let student of students){
    let totalMarks = 0;

    for (let mark of student.marks){
        totalMarks += mark;
        totalMarksAll += mark;
        count++;
    }

    let avg = totalMarks / student.marks.length;
    console.log(student.name + " " + avg);
}

console.log("Overall Average:", totalMarksAll / count);