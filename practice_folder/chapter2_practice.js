//  data types practice 

// Task 1: String Cleaning + Template Literal

// Ek variable let rawName = "   gAyAtRi   "; di gayi hai.
// • Iske aage-peeche ke spaces hatayein.
// • Iske saare aksharon ko CAPITAL letters mein badlein.
// • Template literal (backticks  ) use karke print karein:  "Welcome, GAYATRI!"


let rawname = " gAyAtRi  ";
console.log(rawname); 
console.log(rawname.trim());
console.log(rawname.toUpperCase());
console.log(`"welcome, ${rawname.trim().toUpperCase()}!"`);

// Task 2: Number + Math + BigInt Check

// • Ek rawPrice = "499.75" (String) ko decimal ke saath asli Number mein badlein, usme 100 add karein, aur Math.round() se round-off karke print karein.

let rawprice = "499.75";
console.log(rawprice);
console.log(typeof rawprice);
let realnum = Number(rawprice);
console.log(realnum);
console.log(typeof realnum);
let add = (realnum + 100);
console.log(add);
console.log(Math.round(add))

// • Ek BigInt variable banayein 9007199254740995n aur usme 5n add karke print karein.
let bnum = 9007199254740995n;
console.log(bnum + 5n);

// Task 3: Complete Login & OTP Function (Final Boss 🔥)

// Ek function loginWithOTP(email, enteredOtp) banayein:
// 1. Agar email khali, null, ya undefined ho, ya usme "@" nahi ho (!email || !email.includes("@")), toh return karein: "Invalid Email"
// 2. Email ko clean (.trim().toLowerCase()) karein.
// 3. Agar cleanEmail === "user@gmail.com" AUR Number(enteredOtp) === 1234 ho, toh return karein: "Login Successful!", warna return karein: "Wrong Email or OTP"
// 4. Function ko call karke uska result ek variable mein store karein aur print karein

function loginwithOtp(email){
    if (Boolean(email) && !email){
        console.log('your email is: ', email);
    }else{
        console.log('enter email pls')
    }
};
loginwithOtp("gayatribarle#gmail.com");

//  when the value is assign in the variable then its give us true other wise it give us false 
// if (bnum){
//     console.log(Boolean(bnum));
// } else{
//     console.log( Boolean(bnum));
// };