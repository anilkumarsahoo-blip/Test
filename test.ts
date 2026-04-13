let myName: string = "Test"

let num: number = 5

console.log(myName);
console.log(num);

let isAdult: 'ram' | 'res' ='ram';

interface User{
    age: number,
    name: string
}
class User2{
    id: number=0;
    age?: number
    name?: string
}


let xt: User2 | User ;

let person : typeof xt; 

console.log("HEEEE");

console.log("Knee");
