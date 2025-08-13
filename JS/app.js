//profilelookup
let contacts = [
    {
        "firstname":"Candy",
        "lastName":"Pitts",
        "Phone":"601-433-0000",
        "likes":["Gone with the Wind", "Pioneer Woman", "Victorian Style Art"]
    },
    {
         "firstname":"Doris",
        "lastName":"Pippin",
        "Phone":"850-867-0000",
        "likes":["Quilting", "Women's Conferences"]  
    },
    {
         "firstname":"Lorine",
        "lastName":"Sallis",
        "Phone":"601-477-0000",
        "likes":["Chickens", "traveling", "family Parties"]  
    },
    {
        "firstname":"Diane",
        "lastName":"Parker",
        "Phone":"601-916-0000",
        "likes":["diy", "sewing", "gardening"]  
    },
];

function lookUpProfile(name, prop){
    for (let i = 0; i < contacts.length; i++){
        if (contacts[i].firstname === name){
            return contacts[i][prop] || "no such property"
        }
    }
    return "no such contact"; 
}
let data = lookUpProfile("Doris", "Phone");
console.log(data);
//generate random fraction

let randomNumberbetween0and19 = Math.floor(Math.random() * 20);
//random number between 0 and nine.
function randomWholeNumber(){
    return Math.floor(Math.random() * 10);
}
console.log(randomWholeNumber());

//random number in range
function ourRandomRange(ourMin, ourMax){
    return Math.floor(Math.random() * (ourMax - ourMin + 1)) + ourMin;
}
 let myRandom = ourRandomRange(1,9);
console.log(myRandom);
//parse integer
function convertToInteger(str){
    return parseInt(str);
}
convertToInteger("56");
//convert bionary
function convertToInteger(str){
    return parseInt(str, 2);
}
convertToInteger("10001001");

//turnery 
function checkSign(num){
    return num > 0 ? "positive" : num < 0 ? "negative" :"zero";
}
console.log(checkSign(0));
//Object freeze
function freezeObj(){
    "use strict";
    const MATH_CONSTANTS ={
        PI: 3.14
};
Object.freeze(MATH_CONSTANTS)
try{
    MATH_CONSTANTS.PI =99;
}catch(ex){
    console.log(ex);
}
    return MATH_CONSTANTS.PI;
}
const PI = freezeObj();
console.log(PI);
//anonymous function
const magic = () => new Date();
const myConcat = (arr1, arr2) => arr1.concat(arr2);
console.log(myConcat([1, 2], [3, 5]));

//higher order arrow functions
const realNumArray =[4, 5.6, -9.8, 3.14, 42, 8.34, -2];

const squareList = (arr) => {
    const squaredIntegers = arr.filter(num => Number.isInteger(num) && num> 0).map(x => x * x);
    return squaredIntegers;
};
const squaredIntegers =  squareList(realNumArray);
console.log(squaredIntegers);
//rest operator
const sum = (function(){
    return function sum(...args){
      return args.reduce((a,b) => a+b, 0);
    };
})();
console.log(sum(1,2,3,4));
//spread operators
const arr1 =['jan','feb','mar','apr','may','jun'];
let arr2;
(function(){
    arr2=[...arr1];
    arr1[0] = 'potato'
}) ();
console.log(arr2);
//destructuring
let voxel = {x:3.6, y: 7.4, z:6.54};
// var x = voxel.x; these three same as the const below
// var y = voxel.y;
// var z = voxel.z;
const {x:a, y:b, z:c} = voxel;
//
const AVG_TEMPERATURES = {
    today:77.5,
    tomorrow:79
};
function getTempOfTmrw(avgTemperatures){
    "use strict";
    const {tomorrow:tempOfTomorrow} = avgTemperatures;
    return tempOfTomorrow;
}
console.log(getTempOfTmrw(AVG_TEMPERATURES));
//
const LOCAL_FORECAST ={
    today: {min:72, max:83},
    tomorrow:{min:73.3, max:84.6}
};
function getMaxOfTmrw(forecast){
    "use strict";
    const { tomorrow : {max: maxOfTomorrow} } = forecast;
    return maxOfTomorrow;
}
console.log(getMaxOfTmrw(LOCAL_FORECAST));
//
const source =[1,2,3,4,5,6,,7,8];
function removeFirstTwo(list){
    const [ , , ...arr] = list;
    return arr;
}
const arr = removeFirstTwo(source);
console.log(arr);
//
const stats = {
    max:56.78,
    standard_deviation:4.34,
    median:34.54,
    mode: 23.87,
    min:-0.75,
    average:35.85
};
const half = (function(){
    return function half({max, min}){
        return(max + min) / 2.0;
    };
})();
console.log(half(stats));
//template Literals
const person = {
    name:"Joe",
    age:56
};
const greeting =`Hello, my name is ${person.name}! I am ${person.age} years old`;
console.log(greeting);
//
// const Person =(name, age, gender)=> {
//     return{
//         name:name,
//         age:age,
//         gender:gender
//     };
// };
//or easier way
const createPerson = (name, age, gender) => ({name,age,gender});
console.log(createPerson("John", 45,"male"));
//declarative functions object with function
const bicycle = {
    gear:2,
    setGear(newGear){
        "use strict";
        this.gear = newGear;
    }
};
bicycle.setGear(3);
console.log(bicycle.gear);
//Class syntex
class SpaceShuttle {
    constructor(targetPlanet){
        this.targetPlanet = targetPlanet;
    }
}
var zeus = new SpaceShuttle('Jupiter');
console.log(zeus.targetPlanet);
//
class Book {
    constructor(author){
        this._author =author;
    }
    get writer(){
        return this._author;
    }
    set writer(updatedAuthor){
        this._author = updatedAuthor;
    }
}
function makeClass(){
    class Thermostat {
        constructor(temp) {
            this._temp = 5/9 * (temp-32);
        }
        get temperature(){
            return this._temp;
        }
        set temperature(updatedTemp){
            this._temp = updatedTemp;
        }
    }
    return Thermostat;
}
const Thermostat = makeClass();
const thermos = new Thermostat(76);
let temp = thermos.temperature;
thermos.temperature = 26;
temp = thermos.temperature;