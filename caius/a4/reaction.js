var gameState = "wait"; // "wait", "started", "ended"
var newColor = "red";
var startTime;
var timerInterval;
var lastTime = null;


function updateBestTimeDisplay() {
	var bestEl = document.getElementById("best-time");
	if (bestEl && bestTime !== null) {
		bestEl.innerHTML = "Best: " + bestTime.toFixed(3) + " seconds";
	}
}

function react() {
	var output = document.getElementById("output");
	var timerEl = document.getElementById("timer");

	if (gameState == "wait") {
		// 1. Display game over if the button is pressed too soon
		output.innerHTML = "Too soon. lol";
		gameState = "ended";
	} 
	else if (gameState == "started") {
		// 2. Stop the timer if it has already started
		clearInterval(timerInterval);
		var finalTime = ((Date.now() - startTime) / 1000).toFixed(3);
		lastTime = finalTime + " seconds";
		
		document.getElementById("timer").innerHTML = finalTime + " s";
		output.innerHTML = "Your reaction was pitiful. Merely  " + finalTime + " seconds.";
		reactBtn.innerHTML = "Retry";
		
		// 3. Change gameState to "ended"
		gameState = "ended";
	}

	else if (gameState == "ended") {
		clearInterval(timerInterval);
		document.body.style.backgroundColor = "white";
		if (lastTime !== null) {
			timerEl.innerHTML = lastTime;
		}
		output.innerHTML = "Is it red?";
		reactBtn.innerHTML = "IT'S RED";
		gameState = "wait";
	}
}


function updateTimer() {
	var elapsedTime = ((Date.now() - startTime) / 1000).toFixed(3);
	document.getElementById("timer").innerHTML = elapsedTime + " s";
}

function updateBackground() {
	// DO NOT MODIFY THIS CONDITION
	if (Math.random() < 0.02 && gameState == "wait") {
		// 0. Change background color to red
		document.body.style.backgroundColor = newColor;
		
		// 1. Start the timer
		startTime = Date.now();
		
		// 2. Show the timer on the screen (updates every 10ms)
		timerInterval = setInterval(updateTimer, 10);
		
		// 3. Change gameState to "started"
		gameState = "started";
	}
}

// DO NOT MODIFY THIS LINE
setInterval(updateBackground, 100);