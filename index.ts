console.log("hello world"); 

// let a = 10;

// let a = ""; 

// console.log(a + 12);


// let b: string; 
// b = 12;
// b= "";

//* variable declaration method
//! let, const,  var 

//* data Types
//? number 
let a: number;

//? string 
let b: string;

//? boolean 
let c: boolean;
//?null
let d: null;

//?undefined
let e: undefined;

//!

//? any 

let f: any;

f = "any type"
f = 12;
console.log(f.toUpperCase());

//? unknown

let g: unknown;
g= "unknown type";
g= 34;

if(typeof g === "string"){


console.log(g.toUpperCase());
} 


//?void
//?never 

//* array 

let numbers: number[] = [1, 2, 3];
numbers.push(12);

let strings: Array<string> =["3", "abc"];
strings.push("xyz");

//* tuple 
//? 

//user  => [name, email, age]
let tuple: [string, string, number][]= ["john", "john@gmail.com", 26];

// let h: [ string, string, number][] = [
//     ["john", "j@gmail.com", 26],
//     ["john", "j@gmail.com", 26],
//     ["john", "j@gmail.com", 26],

// ];


//!object 


// let user : {
//     name: string;
//     email: string;
//     password: string;
// } = {
//     name: "ajit",
//     email: "ajit@gmail.com",
//     password: "2323423",
// };

// let user1: {
//     name: string;
//     email: string;
//     password: string;
// } = {
//     name: "ajit",
//     email: "ajit@gmail.com",
//     password: "2323423",
// };
// let user2 : {
//     name: string;
//     email: string;
//     password: string;
// } = {
//     name: "ajit",
//     email: "ajit@gmail.com",
//     password: "2323423",
// };


//! Interface

interface Iuser { 
    name: string;
    email: string;
    password: string;
    phone?: string
}

let user: Iuser = {
    name: "john",
    email: "john@gmail.com",
    password: "34r3454545",
    phone: "4534535345",
};
let users: Array<Iuser> = [{name:"",email:"", password:"",}];

let user1: Iuser ={
    name: "adasdf",
    email: "dfsdfds@gmail.com",
    password: "234523525"
    
}

//array , objects 

// let users: {name: string, email: string}[] = [{name:'', email:''}]
// let users; Iuser[] = [{name: "", email:"", password:""}];
let users: Array<Iuser> = [{name:"",email:"", password:"",}];


//!type alias


