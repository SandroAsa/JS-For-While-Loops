// --------------------------------------one-------------------------------------

// for version

for(let i = 1; i <= 20; i++){
    console.log(i)
}

// while version

let whileI = 1

while (whileI <= 20){
    console.log(whileI)
    whileI++
}

// ------------------------------------two--------------------------------------

let twoUserNumber = +prompt("Enter a number.")

while (twoUserNumber >= 1){
    if(twoUserNumber % 2 == 0){
        console.log(`Even. ${twoUserNumber}.`)
    }else{
        console.log(`Odd. ${twoUserNumber}.`)
    }
    twoUserNumber--
}

// -------------------------------three--------------------------------------

let threeUserNumber = Math.abs(+prompt("Enter a Number.")) // Math.abs so the user isnt required to enter a positive number, code just sees it as one

let threeSum = 0

while (threeUserNumber >= 1){
    threeSum += threeUserNumber
    threeUserNumber--
}

console.log(threeSum)

// -------------------------------four-----------------------------------

let fourUserNumber = +prompt("Enter a Number.")

for (let multiplication = 1; multiplication <= 10; multiplication++){
    console.log(fourUserNumber * multiplication)
}

// -----------------------five---------------------------------

const randomNumber = Math.floor(Math.random()*100)
let userGuess = +prompt("Guess a Number.")

while (userGuess != randomNumber){
    if(userGuess - randomNumber <= 1){
        console.log("The number is higher than your guess.")
    }else(
        console.log("The number is lower than your guess")
    )
    userGuess = +prompt("Guess again.")
}
console.log(`You guessed it right! the number was ${randomNumber}.`)