var gameState = "wait"; // "wait", "started", "ended"
var startTime;
var endTime;
var timer;
var newColor = "red";

function react() {
	if (gameState == "wait") {
		document.getElementById("output").innerHTML = "Game Over! You clicked too soon.";
		gameState = "ended";
	}
	else if (gameState == "started") {
		endTime = new Date();
		var reactionTime = (endTime - startTime) / 1000;
		document.getElementById("timeDisplay").innerHTML = reactionTime.toFixed(2);
		document.getElementById("output").innerHTML = "Good! Your reaction time was " + reactionTime.toFixed(2) + " seconds!";
		gameState = "ended";
		clearInterval(timer);
		newColor = "green";
		document.body.style.backgroundColor = newColor;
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

function updateBackground() {
	// DO NOT MODIFY THIS CONDITION
	if (Math.random() < 0.02 && gameState == "wait") {
		// Need to implement:
		// 0. change background color to red (done)
		// 1. start the timer
		// 2. show the timer on the screen; need place in HTML
		// 3. change gameState to "started"
		document.body.style.backgroundColor = newColor;
		startTime = new Date();
		gameState = "started";
		timer = setInterval(updateTime, 100);
		document.getElementById("buttonID").innerHTML = "Click!"

	}
}

function updateTime() {
	var currentTime = new Date();
	var timePassed = (currentTime - startTime) / 1000;
	document.getElementById("timeDisplay").innerHTML = timePassed.toFixed(2);
}


// DO NOT MODIFY THIS LINE
setInterval(updateBackground, 100);
