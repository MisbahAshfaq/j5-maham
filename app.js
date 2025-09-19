// chapter =23 to 30
// Q;3
// var str = "pakistani";

// var findindex = str.indexOf("n");

// document.write("Index of 'n' in " + str + " is: " + findindex  );"<br>"

// // // Q4
// var str = "HelloWorld";
// var findindex = str.lastIndexOf("l");
// document.write("Last index of 'l' in " + str + " is: " + findindex  ); "<br>"

//  // Q;5
//  var str = "pakistani";

// var findindex = str.indexOf("i");

// document.write("Index of 'i' in " + str + " is: " + findindex  );

// Q;6 ;repeat Q;1 concatation
// var firstName = "Maham";
// var lastName = "Ashfaq";

// var fullName = firstName.concat(" ", lastName);

// document.write("Full Name: " + fullName);
// Q;7
// var str = "Hyderabad";
// var city = str.replace("Hyder", "Islam");
// document.write(city);

// Q;8
// var str ="Ali and Sami are best friends. They play cricket and football together";
// document.write(str.replace("and","&"));
// document.write(str.replaceAll("and", "&"));

// Q;9
// var str = "472";
// var num = Number(str);

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// Q;10
// var city = prompt("Enter your city name");

// document.write("Your city: " + city.toUpperCase());

// Q;11
// var userInput = prompt("Enter a word:");
// var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCase);

// // Q;12

// var num = 35.36;
// var str = num.toString();      
// var result = str.replace(".", ""); 

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// // Q;14
// var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery! What do you want to order?");

// if (bakery.includes(userInput.toLowerCase())) {
//     document.write(userInput + " is available at our bakery.");
// } else {
//     document.write("We are sorry. " + userInput + " is not available in our bakery.");
// }

// // Q;15
// var password = prompt("Enter your password:");

// var hasAlphabet = /[a-zA-Z]/.test(password);
// var hasNumber = /[0-9]/.test(password);

// if (password.length < 6) {
//     document.write("Password must be at least 6 characters long.<br>");
   
//     document.write("Please enter a valid password.");
// } else if (!isNaN(password.charAt(0))) {
//     document.write("Password cannot begin with a number.<br>");
 
//     document.write("Please enter a valid password.");
// } else if (!(hasAlphabet && hasNumber)) {
//     document.write("Password must contain both alphabets and numbers.<br>");
 
//     document.write("Please enter a valid password.");
// } else {
//     document.write("Entered password: " + password + "<br>");
//     document.write("Valid password ");
// }

// Q;16
var university = ["University of Karachi"];
document.write(university[0] );

// Q;17
  var country = prompt("Enter your country name");

var lastChar = country.charAt(country.length - 1);

document.write("User input: " + country + "<br>");
document.write("Last character: " + lastChar);


// Q;18
// var text = "The quick brown fox jumps over the lazy dog";

// var lowerText = text.toLowerCase();

// var count = (lowerText.match(/the/g) || []).length;
// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");

// chapter 26-30 ;Q;19 

// var num = 3.45214;

// var roundValue = Math.round(num); 
// var floorValue = Math.floor(num);  
// var ceilValue  = Math.ceil(num);   

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + roundValue + "<br>");
// document.write("Floor value: " + floorValue + "<br>");
// document.write("Ceil value: " + ceilValue);

// // Q;19 
// var num = -2.673;

// var roundValue = Math.round(num);  // nearest integer
// var floorValue = Math.floor(num);  // always down (towards -∞)
// var ceilValue  = Math.ceil(num);   // always up (towards +∞)

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + roundValue + "<br>");
// document.write("Floor value: " + floorValue + "<br>");
// document.write("Ceil value: " + ceilValue);

// // Q;19 
// dice game
// var dice = Math.floor(Math.random() * 6) + 1;
// document.write("Random dice value: " + dice);

//  // Q;19 
// // tell or head game
// var headUser = prompt("Enter Head user name:");
// var tailUser = prompt("Enter Tail user name:");

// var coin = Math.floor(Math.random() * 2) + 1; 

// if (coin === 1) {
//     document.write(headUser + " wins the game!");
// } else {
//     document.write(tailUser + " wins the game!");
// }

// Q;20
 var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum );

// Q;21
var weight = prompt("Enter your weight in kilograms");
document.write("Your weight is: " + weight + " kilograms");

// Q;22
var secretNumber = 7;   
var userInput = prompt("Enter a number between 1 and 10");

if (parseInt(userInput) === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Sorry, try again!");
}



