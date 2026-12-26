//  VARIABLES as we know variables are container that store the data 
//  there are 3 keywords are used for declare the variables
//  1 var, 2 let, 3 const.

//  this some of keywords are allow us to change the value of the variables like "var & let" 
//  these two keywords are help to reassign, redeaclare the value of the variables 
//  but "const" keyword is immutable its not allow us any kind of changes in the original value of the variables.

console.log("hello JavaScript");    // this helps to print the code in the terminal 

var Name = "gayatri";    //variable 
console.log(Name);

let roll_num = 217;
console.log(roll_num);

const DOB = "06-07-2004";
console.log(DOB);
console.log(`gayatri's birth date is ${DOB}`);

Name = "NAMAN" ;       //reassignment of the var variable 
console.log(Name);

var Name = "java";   // redeclaration of the variable with same name 
console.log(Name);    //  that means we have two variables with same name 

//  now its same with let keyword 

roll_num = 506;            // reassignment of the let keword variable
console.log(roll_num);

// let roll_num =  417;       not support the redeclaration in let variable 
// console.log(roll_num);       // syntaxerror


// DOB = "7777"             not allow the reassignment "typeerror"
// console.log(DOB);

// const DOB = 444;
// console.log(DOB);          SYNTAX ERROR already declared 