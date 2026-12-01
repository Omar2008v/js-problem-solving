
// ! 1-

/* 

var userName= prompt("Enter Your Name");

var userAge= prompt("Enter Your Age");

console.log('hello '+ userName +'! You are '+userAge+' years old and you were born around 2006 ');

 */


// ! 2-


/* 
var EGP=+prompt('Write the Number');

var USD= EGP/47.22;

var EUR= EGP/54.35;

var GBP= EGP/61.95;

console.log(`${EGP} EGP = $${USD}, €${EUR} EUR, £${GBP} GBP`);

 */


// ! 3-

/* 
var userNumber=+prompt('Enter the number')


if(userNumber%2===0){
    console.log(userNumber + ' is an even number ');
} else if(userNumber%2!==0){
    console.log(userNumber + ' is an odd number ')
}
 */


// ! 4-


/* var hour = 20;

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} 
else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} 
else {
    console.log("Good evening!");
} */

// ! 5-


/* var score1=+prompt('Enter score1');
var score2=+prompt('Enter score2');
var score3=+prompt('Enter score3');
var average=(score1+score2+score3)/3;

if(average>=50){
    console.log('Average: '+ average +', Status:pass')
}else{
      console.log('Average: '+ average +', Status:fail')
} */


// ! 6-

/* var num1=+prompt('enter num1')
var num2=+prompt('enter num2')
var operator=prompt('enter operator (+,-,*,/)')
var result;
switch(operator){

    case "+":
    result=num1+num2;
    console.log(`${num1} + ${num2} = ${result}`);
    break;

    
    case "-":
    result=num1-num2;
    console.log(`${num1} - ${num2} = ${result}`);
    break;

    case "*":
    result=num1*num2;
    console.log(`${num1} * ${num2} = ${result}`);
    break;

    case "/":
    result=num1/num2;
    console.log(`${num1} / ${num2} = ${result}`);
    break;

    default :
    console.log("Invalid operator");
    
} */



// ! 7-

/* 
var num=+prompt('enter the number')

for(var i=1 ;i<=10 ;i++){
       console.log(`  ${num} * ${i} = ${i * num}     `);
       
} */


// ! 8-

/* for(var i=2 ; i<=10 ; i+=2){
    console.log(i)
}
 */
// ! 9-

/* var res=1;
for(var i= 5 ;i >= 1 ; i--){
  
    res*=i;     
}

console.log(res);
 */

// ! 10-

/* var n = 0;
while(n*n <=50){
    n++;
}
console.log(n);
 */


// ! 11-

/* 
var num1=+prompt('Enter num1');
var num2=+prompt('Enter num2');

num1=num1+num2;
num2=num1-num2;
num1=num1-num2;


console.log(`After Swapping: num1=${num1}, num2=${num2}`)

 */



// ! 12-
/* 
var userAge=+prompt("enter your age");
var hasTicket=!!prompt("has Ticket?");

if( userAge>=18 || Boolean(hasTicket==="yes") ){

  console.log( "Access granted: true");
   
}else{
    console.log("Access granted: false");
}
  */



// ! 13-

/* 
var num1=+prompt("number1")
var num2=+prompt("number2")
var num3=+prompt("number3")

var Largest;

if(num1>=num2){
    if(num1>=num3){
        Largest =num1;
    }else{
        Largest=num3;
    }
}else{
    if(num2>=num3){
        Largest =num2;
    }else{
        Largest=num3
    }
}

console.log(`Largest number is: ${Largest}`);

 */

// ! 14-

/* 
var hours = +prompt("Enter hours worked:");
var rate = +prompt("Enter hourly rate:");

var regular;
var overtime;
var total;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * (rate * 1.5);
} else {
  regular = hours * rate;
  overtime = 0;
}

total = regular + overtime;

console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

 */

// ! 15-



/* var weight = +prompt("Enter your weight in kg:");
var height = +prompt("Enter your height in meters:");

var bmi = weight / (height * height);
var category = "";

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi >= 18.5 && bmi <= 24.9) {
  category = "Normal weight";
} else if (bmi >= 25 && bmi <= 29.9) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category); */


// ! 16-

/* 

var amount = +prompt("Enter purchase amount:");

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

 */


// ! 17-


/* var currentBalance = 500;
var operation = +prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

switch (operation) {
  case 1:
    console.log("Your balance is: $" + currentBalance);
    break;
  case 2:
    var withdrawAmount = +prompt("Enter amount to withdraw:");
    currentBalance = currentBalance - withdrawAmount;
    console.log("Withdrew $" + withdrawAmount + ", New balance: $" + currentBalance);
    break;
  case 3:
    var depositAmount = +prompt("Enter amount to deposit:");
    currentBalance = currentBalance + depositAmount;
    console.log("Deposited $" + depositAmount + ", New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}
 */


// ! 18-

/* 

var output = "";

for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    output += "FizzBuzz ";
  } else if (i % 3 === 0) {
    output += "Fizz ";
  } else if (i % 5 === 0) {
    output += "Buzz ";
  } else {
    output += i + " ";
  }
}

console.log(output);

 */



// ! 19-


/* var rows = +prompt("Enter number of rows:");

for (var i = 1; i <= rows; i++) {
  var stars = "";
  for (var j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}

 */


// ! 20-
/* 
var num = prompt("Enter a number:"); 
var sum = 0;

for (var i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}

console.log("Sum of digits: " + sum);

 */