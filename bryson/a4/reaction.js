var gameState = "wait";
var startTime = 0;
var timerID;

function react() {
	if (gameState == "wait") {
		document.getElementById('output').innerHTML = "Too soon! Game over.";
		gameState = "ended";
	}
	else if (gameState == "started") {
		clearInterval(timerID);
		var finalTime = (Date.now() - startTime) / 1000;
		document.getElementById('output').innerHTML = "Your time: " + finalTime.toFixed(3) + " seconds";
		if (finalTime < 2) {
			document.getElementById('niceImage').style.display = "block";
		}
		gameState = "ended";
	}
}

function showTime() {
	var time = (Date.now() - startTime) / 1000;
	document.getElementById('output').innerHTML = "Time: " + time.toFixed(3) + " seconds";
}

var newColor = "red";

function updateBackground() {
	if (Math.random() < 0.02 && gameState == "wait") {
		document.body.style.backgroundColor = newColor;
		startTime = Date.now();
		timerID = setInterval(showTime, 10);
		gameState = "started";
	}
}

setInterval(updateBackground, 100);
