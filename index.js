// x = Symbol()

// // console.log(typeof x);


// // Object
// const person = {firstName:"John", lastName:"Doe"};

// // Array object
// const cars = ["Saab", "Volvo", "BMW"];

// // Date object
// const date = new Date("2022-03-25");

// // console.log(typeof person);
// // console.log(typeof cars);
// // console.log(typeof date);

// // VAR 

// // function testVar() {
// //     console.log(a); // undefined (hoisted)
// //     var a = 5;
// //     var a = 10; // re-declaration allowed
// //     console.log(a); // 10
// // }
// // testVar();

// // LET 

// if (true) {
//     let b = 20;
//     console.log(b); // 20
// }
// // console.log(b); // Error! b is block-scoped

// // CONST

// const c = 30;
// // c = 40; // Error! Cannot reassign
// const obj = { name: "Alice" };
// obj.name = "Bob"; //  Allowed, object is mutable

// sd = 5

// console.log("5" + 2 + 3);
// console.log(2 + 3 + "5");

// let xy = 3;

// {
//     let xy = 5
//     console.log(xy);
    
// }
// console.log(xy);

// console.log(a);
// var a = 5

// var x = 10;
// console.log(this.x); // 10

// let y = 20;
// const z = 30;

// console.log(this.y); // undefined
// console.log(this.z); // undefined

// {
// let x = 2;   // Allowed
// var x = 3;   // Not allowed
// }

// carName = "Volvo";
// var carName;

// carName = "Saab";
// let carName = "Volvo";

// console.log(5%10);

// let text = "12345";

// let min = Math.min(...text);
// let max = Math.max(...text);

// console.log(min, max);


// switch(condition) {
//     case 1 : 
//         break;

//     case 2 :
//         break;

//     default:
//         break;
// }



// let str = "Hello";
// console.log(str.length);


// let str = "Hello";
// console.log(str.charAt(1));

// let str = "A";
// console.log(str.charCodeAt(0));

// let str = "😊";
// console.log(str.codePointAt(0));

// let str1 = 'Hii '
// let str2 = 'Hello'

// console.log(str1.concat(str2));
// console.log(str1.at(-2));

// let str = "Hello";
// console.log(str.at(-1));
// console.log(str[2]);


// let str = "Hello World ";
// console.log(str.slice(0, 5));
// console.log(str.repeat(5));

// x = str.replace("H", "OO")

// console.log(str);
// console.log(x);

// console.log(str.split(" "));


// function revseNumber(number) {
//     return parseInt(number.toString().split('').reverse('').join('')) * Math.sign(number)
// }
// console.log(revseNumber(1234));
// console.log(revseNumber(-1234));

// function revString(text) {
//     return text.toString().split('').reverse().join('')
// }
// console.log(revString("Hiii"));

// function revNum(num) {
//     let revNum = 0;
//     let n = Math.abs(num);
//     console.log(n);
    
// }


// console.log(revNum(1234));

// function reverseString ( text ) {
//     reverse = ''
//     for (i = text.length - 1; i >= 0; i--) {
//         reverse+=text[i]
//     }

//     return reverse;
// }


// function reverseString(text) {
//     let reverse = '';

//     const splitText = text.split(' ');

//     for (let i = 0; i < splitText.length; i++) {
//         const sTest = splitText[i].split('').reverse().join('');
//         console.log(sTest);
//         reverse = reverse + (i > 0 ? ' ' : '') + sTest;
//     }

//     return reverse;
// }

// console.log(reverseString("Anil Kumar Sahoo"));



// let num = 2353;
// let rev = 0;

// while (num !== 0) {
//     let remainder = num % 10;
//     rev = rev * 10 + remainder;
//     num = num / 10;
// }

// console.log(rev); // 54321


// let getData = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         let success = true;

//         if (success) {
//             resolve("Hiii");
//         } else {
//             reject("Hello");
//         }
//     }, 1000);
// });

// async function getData() {
//     return (await fetch('..')).json();
// }

// getData().then(data => {
//     console.log(data);
// }).catch(

// ).finally()

// let arr = [1, 2, 3, 4];

// let sum = arr.reduce((acc, curr) => acc + curr, 1);

// console.log(sum); // 10


// Sort a Number Array

// const arr = [9, 14, 8, 2, 8]

// let res = arr.sort((a,b) => (a-b))

// console.log(res);


// const arr = [10, 20, 30, 20];

// console.log(arr.indexOf(20)); // 1

// Find Unique
// const arr = [1, 2, 2, 3, 4, 4];

// let uniqueSet = new Set(arr)
// unique = [...uniqueSet];

// console.log(unique);


// function unique(arr) {
//     let uniArr = [];

//     for (let i = 0; i < arr.length; i++) {
//         if(!(uniArr.includes(arr[i]))) {
//             uniArr.push(arr[i]);
//         }
//         else{
//             console.log(arr[i]);
//         }
//     }

//     return uniArr;
// }

// console.log(unique([1, 2, 2, 3, 4, 4]));


// const arr = [5, 10, 2, 8];

// function findMax(arr) {
//     let temp = arr[0];

//     for (let i = 0; i <= arr.length; i++) {
//         if(arr[i] < temp) {
//             temp = arr[i]
//         }
//     }

//     return temp

// }

// console.log(findMax([5, 10, 2, 8]));

// const arr = [5, 10, 2, 8];

// const max = Math.max(...arr)
// console.log(max);

// function findMin(arr) {
//     let min = arr[0];

//     for( let i = 0; i < arr.length; i++) {
//         if (arr[i] > min) {
//             min = arr[i]
//         }
//     }

//     return min

// }

// console.log(findMin([5, 10, 2, 8]));

// function findSum(arr) {
//     return arr.reduce((acc, curr) => acc + curr, 0)
// }

// console.log(findSum([5, 10, 2, 8]));


// function isPalindrom(text) {
//     revTest = text.split('').reverse().join('')
//     return text === revTest;
// }

// console.log(isPalindrom("madakm"));

// function countOcc(arr) {
//     return arr.filter((x) => x === 2).length
// }

// console.log(countOcc([1, 2, 2, 3, 2]));


// const arr = [1, [2, [3, 4]]];

// function flatArr(arr) {
//     return arr.flat(Infinity)
// }

// console.log(flatArr([1, [2, [3, 4]]]));

// const a = [1, 2];
// const b = [3, 4];

// let newArr = [...a, ...b]

// console.log(newArr);

// function firstUniqueChar(str) {
//     for (char of str) {
//         if(str.indexOf(char) === str.lastIndexOf(char)){
//             return char
//         }
//     }
// }

// console.log(firstUniqueChar("aabbcde")); 

// function makeSort(arr){
//     return arr.sort((a, b) => a - b)
// }

// function capitalize(str){
//     let word = str.split(' ')
//     .map(word => word[0].toUpperCase() + word.slice(1)).join(' ')
//     return word;
    
// }


// console.log(capitalize("anil kumar sahoo"));


// let a = 5, b = 6;

// [a, b] = [b, a]

// console.log(a, b);

// let temp = a;

// a = b;
// b = temp

// console.log(a, b);

// a = a + b
// b = a - b
// a = a - b
// a = a * b
// b = a / b
// a = a / b

// console.log(a, b);

// function removeFalsy(arr) {
//     return arr.filter(x => x == true)
// }

// console.log(removeFalsy([0, 1, false, 2, "", 3]));

// const a = [1, 2];
// const b = [2, 3];

// let newArr = [...a, ...b]
// let union = [...new Set(newArr)]

// console.log(union);

// const obj = { a: 1, b: 2 };

// let value = Object.values(obj)

// console.log(value);

// let arr = [1, 3, 5, 3, 1, 1, 2, 5]

// let uniqueArr = []

// for ( let i of arr) {
//     let isDuplicate = false;

//     for(j = 0; j < uniqueArr.length; j++){
//         if(uniqueArr[j] === i) {
//             isDuplicate = true;
//             break;
//         }
//     }
    
//     if(isDuplicate == false) {
//         uniqueArr.push(i)
//     }

// }

// console.log(uniqueArr);


// function smallestNumer(obj) {
//     values = Object.values(obj)

//     small = values[0]

//     for(let i = 0; i<= values.lengthl; i++){
//         if(values[i] < small){
//             small = values[i]
//         }
//     }

//     for (key in obj){

//         if(key == small) {
//             return key
//         }
//     }

// }

// console.log(smallestNumer({a:1, b:2, c:3, d:4}));



// console.log(x);
// let x = 5;


// obj = {"a" : 1, "b" : 2}

// console.log(obj);



let x = 5;

x = "Test"
x=1

const arr=[]

console.log(x.at(0));
// console.log(arr.findsIndex())


