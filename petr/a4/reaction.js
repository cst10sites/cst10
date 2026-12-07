var gameState = "wait"; // "wait", "started", "ended"
var startTime = 0;

var gameState = "wait"; // "wait", "started", "ended"
var startTime = 0;

function react() {
	if (gameState == "wait") {
		// button pressed too soon
		document.getElementById("output").innerHTML = "Game over! You pressed too soon.";
		gameState = "ended";
	} else if (gameState == "started") {
		// stop the timer and show the final time
		var elapsed = (Date.now() - startTime) / 1000;
		document.getElementById("output").innerHTML = "Your time: " + elapsed.toFixed(2) + " sec";
		gameState = "ended";
	}
}

/* This code changes the background color to newColor!

   Explanation: updateBackground is called every 0.1 sec by default
   and generates a random decimal number between 0 and 1. If it
   generates a number less than tolerance, it will change
   the background color. The actual time it takes to change color is
   random but by default its average time is
   [interval time in sec] / [probability] = 0.1 / 0.02 = 5 seconds.
*/

var newColor = "red";

function updateBackground() {
	// DO NOT MODIFY THIS CONDITION
	if (Math.random() < 0.02 && gameState == "wait") {
		document.body.style.backgroundColor = newColor;
		startTime = Date.now();
		document.getElementById("output").innerHTML = "";
		gameState = "started";
	}
}

function updateTimer() {
	
	if (gameState == "started") {
		var elapsed = (Date.now() - startTime) / 1000;
		document.getElementById("output").innerHTML = elapsed.toFixed(2) + " sec";
	}
}

// DO NOT MODIFY THIS LINE
setInterval(updateBackground, 100);
setInterval(updateTimer, 10);