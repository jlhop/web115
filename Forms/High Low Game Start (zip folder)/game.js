let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess;
let attempts = 0;
// Prompt user for a number between 1 and 10, or type 999 to exit. 
// Create while loop that continues for as long as the user guesses are incorrect. 
// Loop should count the number of guesses. // Loop should exit if user enters 999 and not display "Too high!" 
// If the guess is too low, the user should be promped "Too low!" and be able to guess again. 
// If the guess is too high, the user should be promped 'Too high!" and be able to guess again. 
// If anything else is entered, the user should be prompted that their input is invalid and // to guess again.
userGuess = Number(prompt("Guess a number between 1 and 10 (or 999 to exit):"));


while (userGuess !== randomNumber) {

    
    if (userGuess === 999) {break;}

    if (isNaN(userGuess) || (userGuess < 1 || userGuess > 10)) {
        userGuess = Number(prompt("Invalid input: You must enter a number between 1 and 10:"));
        continue;}

    attempts++;

    if (userGuess < randomNumber) {userGuess = Number(prompt("Number too low: guess again:"));}

    else if (userGuess > randomNumber) {userGuess = Number(prompt("Number too high: Guess again:"));}}
if (userGuess === randomNumber) {
    attempts++;
    alert(`Good job,, you have guessed the number in ${attempts} tries!`);}