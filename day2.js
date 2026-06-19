//function
function functionName(arg1, arg2) {
  const result = arg1 + arg2;
  console.log(result);
  return result;
}
//variable refrence function
const variableFunction = function () {
  console.log("Some result");
};

variableFunction();

//ARROW FUNCTION
const arrowFunction = (arg) => "Hello " + arg;
const ret2 = arrowFunction("World");
console.log(ret2);

//arrow function behavioour

const arrowFunction2 = () => {
  console.log("Scope arrow");
  return "SOmething";
};

arrowFunction();

const obj = {
  name: "Rajnish",
  func1: function () {
    console.log("Scope normal", this.name);
  },
  func2: () => {
    console.log("Scope arrow", this.name);
  },
};

//arrow function is aanonyous
obj.func1();
obj.func2();

// closure and callback

const outerFuction = (outerArg) => {
  let counter = outerArg;
  const innerFunction = () => {
    counter++;
    console.log(counter);
  };
  return innerFunction;
};

const closureFunc = outerFuction(1);

closureFunc(); //2
closureFunc(); //3  -> preserves the state of counter variable

const closureFunc2 = outerFuction(1);
closureFunc2(); /// 2-> new instance of counter variable

closureFunc();

//Higher Order function , callback       //importance..
const hof1 = (arg1, callback) => {
  callback(arg1);
};

const callbackFunc = (arg) => {
  console.log("Hello", arg);
};

hof1("World", callbackFunc);
hof1("World", (arg) => console.log("Hi", arg));

const calculate = (num1, num2, cb) => {
  const result = cb(num1, num2);
  console.log(result);
  return result;
};

const addition = (a, b) => a + b;
const additionResult = calculate(2, 3, addition);
const sunstractionResult = calculate(5, 2, (a, b) => a - b);

//list/collection callback
const fruits = ["apple", "mango", "Grapes"];
//iteration using  callback
const howToIterate = (item, index, arr) => {
  //logic to iterate
  console.log(index, item);
};

fruits.forEach(howToIterate);

fruits.forEach((item, index) => console.log(index, item));

//map / transform

const transformedFruits = fruits.map((item, idx, arr) => item.toUpperCase());
console.log(transformedFruits);

//UI/UX

const liTags = fruits.map((item, idx) => {
  let classname = "";
  if (idx % 2 == 0) {
    classname = "bg-light text-dark";
  } else {
    classname = "bg-dark text-light";
  }
  return `<li id="${item}" class ="${classname}"> ${item} </li>`;
});

console.log(liTags);

const filteredFruits = fruits.filter((item, idx, arr) => item.length > 5);

console.log(filteredFruits);

const accumulatedValue = fruits.reduce(
  (acc, item, idx, arr) => acc + item,
  "", //initial state
);



console.log(accumulatedValue);



//1. using map, return new array of student name only
//2. Using filter, return new array of students who scored above 80
//3. Using filter, return new array of studens with even index
//4. using reduce, return the total grades of all students