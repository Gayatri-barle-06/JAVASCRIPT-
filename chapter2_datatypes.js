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

//  oprators with number 

console.log(3 + 7);
console.log(19 - 4);
console.log(20/3);
console.log(8*9);

console.log(50%49);

console.log(5**3);     // this calculate cube 
console.log(5 ** 2);       // this one is a square 

// in a number has special numeric values 
// NaN (not a number), infinity 

special_values = NaN;                    // here this is not a number but still has a number type 
console.log(typeof special_values);

console.log(typeof "r" - 5);            // when we want to perform any expression with string with number then its gives NaN
console.log(typeof 2.9 *  5);        // NaN output 
            //here first js run typeof and gives string value and as we know srting and number can't we perform any expresion.

console.log(typeof (6.0 * 2));        // number 
                     // first this is solve after that its become a complete number that's why their datatype is number  

//  infinity 
let infint = 45/0;
console.log(infint);
console.log(4/0);

console.log(-44 / 0);

//infinity: has occure in two cases first dividing with `zero` to any number. and 
//second one is when the number is big and there limits overflow then the output will be infinity"""

//  type coverstion string into number. 
// there are 3 ways- number(), parseint(), parsefloat().

// number() is work when the string's value is a number. 
let numm = "1000";
console.log(Number(numm)- 1);

Wordd = "rrr";
console.log(Number(Wordd)-2);    // not convert bcz wordd is a string.

// now we learn math object's method 
// math.round()
//  it helps to pic one number if any number has value after the point 

console.log(Math.round(5.7));   // 6
console.log(Math.round(8.3));  // 8

// math.floor()
//  its helps to select one that's number is before the point number 

console.log(Math.floor(7.8));  //7
console.log(Math.floor(5.2));   //5

// math.min() 
//  for small number selection 

console.log(Math.min(5,6,8,1,-1,0,55));  // -1

// math.max()
// for big number selection 

console.log(Math.max(88,5,1,0,2,6,99));  // 99

// math.random()
// its generate random numbers by it self 

console.log(Math.random());

const lett = Math.floor(1111 + Math.random() * 2);      // it gives same number after runing the code for multiple time
console.log(lett)                                                //bcz the kryword is used const that immutable 

let otp = Math.floor(1000 + Math.random()* 999);        // its generate different different value bcz the keyword is lllet 
console.log(otp);

// number datatype methods 
// parseint(), parseflaot(), isinteger()
//  these methods are used with the values
console.log(parseInt(552.0124));

console.log(parseFloat(475));

// console.log(isInteger(4.2));  referenceerror this method is not globle method 
console.log(Number.isInteger(25.1));

// there are another methods that used with variables 
// toLocalString()

console.log((12000).toLocaleString());

// toString()
//  this method convert number into string 

console.log(typeof (45612).toString());
let ntos = 145266;
let res = ntos.toString();
console.log(res);
console.log("method lagane ke bad: " , typeof res);
console.log(typeof ntos,  "bina method call kiye");

// toFixed()
console.log((4588.2554).toFixed(2));  // here the value pass in method it's fixed after point value

// SRTING DATATYPE 
//  this is a string type where we store alphabets words and sentences by using double qoutes 

let name1 = "GAYATRI"
let name2 = "PURVA"
console.log(`datatype of purva's name: `, typeof name2);
console.log(`datatype of gayatri's name: `, typeof name1);

console.log(`${name2} and ME- ${name1} we both are "BESTEST FRIEND". `);

// COUNTING STRINGS

console.log(name2.length);
console.log(name1.length);

// string indexing

console.log(name1[0]);
console.log(name2[0]);

console.log(name1.at(-1));    // its print last value of the name
console.log(name2.at(-1));

// string is immutable. means we can't change the value of the string 
let city = "raipur";
console.log(city);
city[0] = "t";    
console.log(city);   // after updating the value there is no changes in original value 

// methods of string datatype 

// trim()
let eml = "  gayatri@gmail.com  ";
console.log(eml);
console.log(eml.trim());
console.log(" hello  ".trimEnd());      

// toLowerCase()

city = "RAIPUR"
console.log(city);
console.log(city.toLowerCase());

//  touppercasea()

city = "naina";
console.log(city.toUpperCase());

// includes()

console.log(eml.includes("@"));     // it gives output in true and false and its use for chechkin special symbol, charaketer .
console.log(eml.includes("x"));

//  slicing 

console.log(city.slice(1,5));
console.log(city.slice(0, 6));        // there is only 5 words are in naina. 6th place is not there but still not error 

console.log(city.at().slice(-5, -1, -1));

// replace()

console.log("hello ragi".replace("ragi", "raga"));
console.log("cup cake and hot coffee".replace("hot coffee", " cold vanila flavered coffee."));

// split()
// its use for make another list or array of the string 

name1 = "raghav arav rumi"
console.log(name1.split(""));   //without space
// [
//   'r', 'a', 'g', 'h',
//   'a', 'v', ' ', 'a',
//   'r', 'a', 'v', ' ',
//   'r', 'u', 'm', 'i'
// ]

console.log(name1.split(" "));
// [ 'raghav', 'arav', 'rumi' ]

// starteith()
console.log("Hello gayatri".startsWith("Hello"));   
// in this method the value should be same the passing and the starting vvvalue 

//  endswith() it same as startswith() method 

// replaceAll()
// its remove all the macthed value from the string sentence

let stiching_machine = "bobin sui bobin dhaga seccor bobin";
console.log(stiching_machine.replaceAll("bobin", "dhagadibbi"));
console.log(stiching_machine);

// indexof()
console.log(city.indexOf("b"));   // this is not a string value but the output is -1
console.log(city.indexOf("i"))    
