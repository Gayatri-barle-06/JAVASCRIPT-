//  DATATYPES  there are 8 types of data tyoe in JAVASCRIPT
//  there are 7 primitive datatype and 1 non primitive that is object datatype 

//  UNDEFINED DATATYPE

let a;             // when we don't assign the value in variable then js gives "undefined"
console.log(a);
console.log(typeof a)        //  UNDEFINED 

//there are main 4 cases 
// empty variable 

let aa;                 // empty variables 
console.log(aa);         

// missing properties in objects

let student = {
    namee: "gayatri", 
    age: 21
};

console.log(student);                 // its print all value of object 
console.log(student.namee);           // name value print 
console.log(student.city);             // it gives undefined 

// in function without return value 

function great(){
    a = "hello dear";
    console.log(a)
};
great();                 //  function call 
hello = great();          // assigning function into the variable 
console.log(hello);         // printing variable 

// missing function argument 

function word(a){
    console.log("hello", a);
}
word();                 // undefined 
word("gunjan");            // hello gunjan 

//  these are the case that gives  us undefined datatype in js 


// NULL DATATYPE 

var namee = null;              //  intentional absence of any value
console.log(namee);
console.log(typeof namee);     // this gives object type but null is not object its a bug and its ocure in 1995. 

//  Question then how can we check it ?? is it null or not 
//  we use condition with "STRICT EQUALITY OPRATERS"

if (namee === null){
    console.log("its null")
}


//  BOOLEAN DATATYPE 
//  in boolean it has only two values "true & false" 
//  its mainly use in conditions and comparitions 

let is_a = true;
console.log(is_a); 
console.log(typeof is_a);

let is_b = false;
console.log(is_b);
is_b = !is_b;

let is_right = true;
console.log(is_right);
is_right = ! is_right;            // exclamation mark that truns true into false and false into true 
console.log(is_right);

// logical oprator &&and, ||or
// this oprators are used with boolean 

if (is_a && is_b){
    console.log("and_logic_oprator: dono hi true hone par, ye if condition print hoga.")
};

if(is_a || is_right){
    console.log("or_logic_oprator: agr dono me se ek bhi true hai to ye print hoga.");
}

//  type convertion in boolean 
//  there are two ways to change the dt 
//  boolean(varname)  and   !!varname    both are responsible for typeconvertion 

num = 1111;
console.log(num);
console.log(typeof num);
//Boolean(num);                  // this worked but not stored thats why its not print or shown 
 let convert = Boolean(num);
console.log(typeof num);

console.log(typeof Boolean(num));
console.log(convert);

// shorcut way !!

let result = 670;
console.log(typeof result);
console.log(result);

result = !!result;
console.log(typeof result);
console.log(result);


//  PRACTICE CODE 
let userName = "";
if (userName !== ""){
    console.log('well come');
} else {
    console.log('name enter kre')
};


// Ek variable let loggedInUser = null; banayein aur if-else se check karein:
let loggedIn = null;
if (loggedIn !== null){
    console.log("dashboard open");
} else{
    console.log("pls login first");
};


function logincheck(loggedinuser){
    if (loggedinuser !== null)
    {
        console.log("Dashboard opened");
    }else{
        console.log("login first")
    };
};
logincheck(null);

// both are same quetions ans but in different ways 

// there is another question  
// Ek function checkAge(age) banayein:
//  Agar age >= 18 ho toh true return karein, warna false return karein.

function checkAge(Age){
    if (Age >= 18){
        console.log("true");
    }else{
        console.log("false");
    };
    // return Age;    without return it gives undefined 
    return Age;           // with return it gives the value
};
checkAge(15);
checkAge(19);
const result1 = checkAge(19);
console.log(result1);

// SYMBOL DATATYPE 
// purpose of creating symbol is hgenrating uniqe value 

let emplyee_id1 = Symbol("ARAV");
let emplyee_id2 = Symbol("ARAV");
console.log(emplyee_id1 , emplyee_id2);
console.log(` emplyee 1 ka name: ${emplyee_id1.description}, emplyee 2 ka name: ${emplyee_id2.description}`);
console.log(typeof emplyee_id1);

if (Symbol("ARAV") === Symbol("ARAV")){
    console.log('TRUE  both are same.');
} else {
    console.log('FALSE  dono same nahi hai.');
};


//  BIGINT DATATYPE 
//  calculation of big number is not possible with number datatype, so, a new datatype is created for 
//  big digit numbers 
//  when we create bigint then we need to use 'n' at the end of the number we assign in the variable


//  there are 2 ways of bigint declaration 
// 1 
let num1 = 700000000n;
console.log(num1);
console.log(typeof num1);

// console.log(5 + 1n);     typeerror because we add two different datatype 
console.log(10n + 35n);     // in bigint there are same type of data are add sub and so on. 

//  2 
let num2 = BigInt(34102);
console.log(num2);
console.log(typeof num2);

console.log(`adding to bigint numbers is: ${BigInt(30 + 23)}`);

//  NUMBER DATATYPE 
//  number is a datatype that allow all the numbers to store in number datatype 
// that means for every number like - integer, float/ decimal, negative all of them store in number.

let inte = 20;
let deci = 4.8;
let nega = -5;
console.log(inte, deci, nega);
console.log(typeof inte, typeof deci, typeof nega);
