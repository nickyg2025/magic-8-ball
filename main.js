// In the first line of the program, define a variable called userName that is set to an empty string.
// If the user wants, he or she can enter his or her name in between the quotation marks.

var userName = 'Nick'

// Below this variable, create a ternary expression that decides what to do if the user enters a name or not
// If the user enters a name — like 'Jane' — use string interpolation to log Hello, Jane! to the console
// Otherwise, simply log Hello!.
var hasName = userName === null ?  "Hello" : `Hello ${userName}`;
console.log(hasName);


// Create a variable named userQuestion.
// The value of the variable should be a string that is the question the user wants to ask the Magic Eight Ball.
var userQuestion = `Will ${userName} become a millionaire?`;

// Write a console.log() for the userQuestion, stating what was asked. 
// You can include the user’s name in the console.log() statement, if you wish!
console.log(userQuestion);

// We need to generate a random number between 0 and 7.
// Create another variable, and name it randomNumber. Set it equal to this expression, which uses two methods from the Math library.
var randomNumber = Math.floor(Math.random() * 8);

// Create one more variable named eightBall, and set it equal to an empty string. 
// We will save a value to this variable in the next steps, depending on the value of randomNumber.
var eightBall = '';

// We need to create a control flow that takes in the randomNumber we made in step 5, 
// and then assigns eightBall to a reply that a Magic Eight Ball would return. 
// Think about utilizing if/else or switch statements.
// Here are 8 Magic Eight Ball phrases that we’d like to save to the variable eightBall:

if (randomNumber === 0) {
    eightBall = 'It is certain';
}
else if (randomNumber === 1)    {
    eightBall = 'It is decidedly so';
}
else if (randomNumber === 2) {
    eightBall = 'Reply hazy try again';
}
else if (randomNumber === 3) {
    eightBall = 'Cannot predict now';
}
else if (randomNumber === 4) {
    eightBall = 'Do not count on it';
}
else if (randomNumber === 5) {
    eightBall = 'My sources say no';
}
else if (randomNumber === 6) {
    eightBall = 'Outlook not so good';
}
else if (randomNumber === 7) {
    eightBall ='Signs point to yes';
}

console.log(eightBall);
