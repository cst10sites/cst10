
var gameState = "wait";
var startTime;
var timerInterval;

function react() {

    if (gameState == "wait") {

        gameState = "ended";
        document.getElementById("output").innerHTML =
            "Game Over! You clicked too soon.";

        document.getElementById("reactBtn").disabled = true;

    } else if (gameState == "started") {

        var endTime = Date.now();
        var reactionTime = (endTime - startTime) / 1000;

        clearInterval(timerInterval);

        gameState = "ended";

        document.getElementById("timer").innerHTML =
            reactionTime.toFixed(3) + " s";

        document.getElementById("output").innerHTML =
            "Your reaction time was " + reactionTime.toFixed(3) + " seconds!";

        document.getElementById("reactBtn").disabled = true;
    }
}


/* Changes the background colour randomly.
   Average waiting time is about 5 seconds.
*/

var newColor = "red";

function updateBackground() {

    // DO NOT MODIFY THIS CONDITION
    if (Math.random() < 0.02 && gameState == "wait") {

        document.body.style.backgroundColor = newColor;

        startTime = Date.now();

        gameState = "started";

        document.getElementById("reactBtn").innerHTML = "Click!";

        document.getElementById("output").innerHTML =
            "GO! Click the button!";

        timerInterval = setInterval(function() {

            var currentTime = (Date.now() - startTime) / 1000;

            document.getElementById("timer").innerHTML =
                currentTime.toFixed(3) + " s";

        }, 10);
    }
}


// DO NOT MODIFY THIS LINE
setInterval(updateBackground, 100);