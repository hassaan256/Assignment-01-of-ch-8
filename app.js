console.log("Javascript connected!");

// Que:01..... Ans:01
// var char = prompt("Enter any character you want.", "a, G or 7");

// var check = char.charCodeAt(0);

// if (check >= 48 && check <= 57) {
//     console.log("It is a number.");
// } else if (check >= 65 && check <= 90) {
//        console.log("It is an upper case letter.");
// } else if (check >= 97 && check <= 122) {
//        console.log("It is a lower case letter.");
// } else {
//        console.log("It is not a alphabet or number.");
// }



// Que:02..... Ans:02
// var num1 = +prompt("Enter first number to check it is larger or not.");
// var num2 = +prompt("Enter second number to check it is larger than first number or not.");

// if (num1 > num2) {
//     console.log("First number larger than second number.");
// } else if (num1 < num2) {
//     console.log("Second number larger than First number.");
// } else if (num1 == num2) {
//     console.log("Both are equal.");
// } else {
//     console.log("Enter a valid number.");
// }



// Que:03..... Ans:03
// var checkNum = prompt("Enter a number to check it is negative, positive or zero.");

// if (checkNum > 0) {
//     console.log("It is a positive number.");
// } else if (checkNum < 0) {
//     console.log("It is a negative number.");
// } else if (checkNum == 0) {
//     console.log("It is a zero.");
// } else {
//     console.log("It is not a number.");
// }



// Que:04..... Ans:04
// var checkVowel = prompt("Enter a single alphabet to check it is vowel or not. ( Only alphabets )");
// checkVowel = checkVowel.toLowerCase();

// if (checkVowel.length == 1) {

//     if (checkVowel == "a" || checkVowel == "e" || checkVowel == "i" || checkVowel == "o" || checkVowel == "u") {
//         console.log("True");
//     } else {
//         console.log("False");
//     }

// } else {
//         console.log("Please! enter only one character.");
// }




// Que:05..... Ans:05
// var correctPAs = "67890";
// var userPas = prompt("Enter a correct password.");

// if (userPas === " ") {
//     console.log("Please enter your password!");
// } else if (userPas === correctPAs) {
//     console.log("Correct! The password you entered matches the original password.");
// } else {
//     console.log("Incorrect password!");
// }




// Que:06..... Ans:06

// It is not working code

// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// else
//     greeting = "Good evening";
// }





// It is working code

// var greeting;
// var hour = 13;
// if (hour < 18) {
// console.log("Good day");
// } else {
// console.log("Good evening");
// }





// Que:07..... Ans:07
var userHour = +prompt("Enter a time in 24 hour format like 1900 = 7pm or 0100 = 1am.");

if (userHour >= 0 && userHour < 1159) {
 alert("Good Morning!");
} else if (userHour >= 1200 && userHour <= 1659) {
     alert("Good Afternoon!");
} else if (userHour >= 1700 && userHour <= 2059) {
     alert("Good Evening!");
} else if (userHour >= 2100 && userHour <= 2359) {
     alert("Good Night!");
} else {
     alert("Invalid time entered!");
}
