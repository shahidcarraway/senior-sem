
// KEEP TRACK OF THE CURRENT QUESTION

let currentQuestion = 1;


// START THE GAME

function startGame(scenario) {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("game").style.display = "block";

    if (scenario === 1) {
        showQuestion(1);
    }
    else if (scenario === 2) {
        showQuestion(2);
    }
    else if (scenario === 3) {
        showQuestion(3);
    }
}


// DISPLAY QUESTIONS

function showQuestion(number) {

    currentQuestion = number;


    // QUESTION 1

    if (number === 1) {

        document.getElementById("question").innerText =
        "You can save one person, but doing so will hurt another. What do you do?";

        document.getElementById("description").innerText =
        "Both decisions have consequences. Choose carefully.";

        document.getElementById("option1").innerText =
        "Save the stranger";

        document.getElementById("description1").innerText =
        "Put another person's life before your loyalty.";

        document.getElementById("option2").innerText =
        "Protect your loved one";

        document.getElementById("description2").innerText =
        "Stay loyal to someone who means everything to you.";

    }


    // QUESTION 2

    else if (number === 2) {

        document.getElementById("question").innerText =
        "You discover a painful truth. Should everyone know?";

        document.getElementById("description").innerText =
        "The truth could change everything.";

        document.getElementById("option1").innerText =
        "Tell the truth";

        document.getElementById("description1").innerText =
        "Honesty matters, even when it hurts.";

        document.getElementById("option2").innerText =
        "Keep it hidden";

        document.getElementById("description2").innerText =
        "Protect someone from a painful reality.";

    }


    // QUESTION 3

    else if (number === 3) {

        document.getElementById("question").innerText =
        "Would you sacrifice your happiness to make someone else happy?";

        document.getElementById("description").innerText =
        "You can only choose one person's happiness.";

        document.getElementById("option1").innerText =
        "Sacrifice yourself";

        document.getElementById("description1").innerText =
        "Put someone else's happiness first.";

        document.getElementById("option2").innerText =
        "Choose yourself";

        document.getElementById("description2").innerText =
        "Your happiness matters too.";

    }

}


// WHAT HAPPENS WHEN SOMEONE CLICKS

function makeChoice(choice) {


    // FIRST QUESTION

    if (currentQuestion === 1) {

        if (choice === 1) {

            showQuestion(2);

        }

        else {

            showQuestion(3);

        }

    }


    // SECOND QUESTION

    else if (currentQuestion === 2) {

        showEnding("THE TRUTH SEEKER");

    }


    // THIRD QUESTION

    else if (currentQuestion === 3) {

        showEnding("THE SELFLESS SOUL");

    }

}


// SHOW THE ENDING

function showEnding(title) {

    document.getElementById("game").style.display = "none";

    document.getElementById("ending").style.display = "block";

    document.getElementById("endingTitle").innerText = title;

    document.getElementById("endingDescription").innerText =
    "Your decisions have shaped your journey. But would you make the same choices again?";

}


// RESTART THE GAME

function restartGame() {

    document.getElementById("ending").style.display = "none";

    document.getElementById("welcome").style.display = "block";

    currentQuestion = 1;

}
