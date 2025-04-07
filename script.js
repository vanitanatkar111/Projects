// //Array - Collections of items , array is mutable, values stored in array in linear way
// let studMarks = [11, 34, 67, 78, 45, 77, 23];
// console.log(studMarks);
// console.log(studMarks.length);

// // Array indices
// console.log(studMarks[5]);
// studMarks[2] = 65;
// console.log(studMarks[2]);

// // string is immutable in javascript 
// let str= "hello";
// str[0] = "y";
// console.log(str);

// // object - Key value pair
// // loops - iterable ( string, objerct, array)

// // for loop
// let sum =0;
// for( let i=0; i<studMarks.length; i++){
//     sum = sum+studMarks[i];
// }
// let avgMarks = sum/studMarks.length;
// console.log(avgMarks);

// // for of - 10% less marks to each student
// studMarks = [100, 200, 300, 400, 500, 600]
// let i = 0;
// for( let mark of studMarks){
  
//   let val = mark/10;
//   studMarks[i] = studMarks[i]-val;
//   i++
// }
// console.log(studMarks);

// array methods 

//push - add to end
//pop() - delete at end and return
//toString - convert array to string
//concat - joins multiple array an returns result
//unshift - add items at start
//shift - delete at start and returns
//slice - returns pieace of the array, slice(startIdx, endIdx)
//splice - change original array (startIdx/add, remove, replce/addnewelement)

// let arrNames = ["veda", "Divya", "Meera", " git", "Preet"];
// console.log(arrNames);
// console.log(arrNames.push("deep", "Vanu", "dev")); // returns updated length of arr , it returns orginal array
// console.log(arrNames.pop()); // returns pop element from array , it returns orginal array

// console.log(arrNames.toString()); // new array with string returns
//  let newArr = ["Veera", "Dhara", "Meet", "Git", "veena", "Seema"];
//  console.log(arrNames.concat(newArr)); // it will create new array and returns
// newArr.unshift("Ira");
//  console.log(newArr);
//  console.log(newArr.shift()); // it will delete first item and return
//  console.log(newArr);
// console.log(newArr.slice(1, 5)); // it will retern new array
// console.log(newArr)
// newArr.splice(2, 3, "ayan", "dhruv"); // it will change original array
// console.log(newArr);
// // create array of names , remove first item, replce any iteam , add item at the end
// let arrEx1 = [100, 200, 300, 400, 500, 600];
// console.log(arrEx1.shift());
// console.log(arrEx1);
// arrEx1.splice(3, 1, 900);
// console.log(arrEx1);
// console.log(arrEx1.push(800));
// console.log(arrEx1);


// Functions -block of code that performe specific task , can be invoked whenever needed.
// function sum(x, y) { return x+y;}
// let z = sum(10, 20);
// console.log(z);
// function parameters have block scope / local varialbe
// Arraow function - compact way of writing function
// const mul = (x, y) => { return x*y }; 
// const sum = (c, d) => c+d; // if arrow function is one line we can skip cirlybraces
// let z = mul(2, 4);
// console.log(z);
// let e = sum(22, 55);
// console.log(e);

//Ex- print count of vowels inside given string
//  function countVowel(str){
//     let count =0;
//     for(const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//     console.log(count);
//  }

// countVowel("VanitaNatkar");
// // by using Arrow function
// const countVow = (str) => {
//     let count =0;
//     for(const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//    return count;
//  }
// console.log(countVow("Vanitanatkar"))

// Method - when function is bind with some data then it call Method
// arr.forEach(callbackFunction) // here it is bind with array so that this call method
// it will execute to each element in the array are return same array
// callback is a function with passed as argument to another function
// let arr = [11, 34, 67, 89, 55];
// arr.forEach((val)=> {
//     console.log(val);
// });

// let str = ["vanu", "Deva","jay" ]
// str.forEach((name) => {
//   console.log(name.toUpperCase());
// });
// // we can print value, index , whole array by using forEach loop bypassing parameters

// str.forEach((name, idx, arr) => {
//     console.log(name, idx, arr);
//   });


// what is higher order function or method
// function which use other function as parameter or returns function as output which called higher order function
// ex forEach is a higher order function

// using forEach print the square of each number
// let numbers = [2, 3, 4, 5, 6];
// numbers.forEach((num)=> {
//     console.log(num*num);
// });
//

// Map - it is silmilar to forEach method only returns new array as output

 

