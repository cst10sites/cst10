var gameState = "wait"; 
var startTime;
var endTime;
var timer;
var newColor = "red";

function react() {
	if (gameState == "WAIT") {
		document.getElementById("output").innerHTML = "WRONG! TOO SOON.";
		gameState = "ended";
	}
	else if (gameState == "started") {
		endTime = new Date();
		var reactionTime = (endTime - startTime) / 1000;
		document.getElementById("timeDisplay").innerHTML = reactionTime.toFixed(2);
		document.getElementById("output").innerHTML = "YOUR REACTION TIME WAS " + reactionTime.toFixed(2) + " seconds!";
		gameState = "ended";
		clearInterval(timer);
		newColor = "green";
		document.body.style.backgroundColor = newColor;
	}
}



function updateBackground() {
	if (Math.random() < 0.02 && gameState == "wait") {
		document.body.style.backgroundColor = newColor;
		startTime = new Date();
		gameState = "started";
		timer = setInterval(updateTime, 100);
		document.getElementById("buttonID").innerHTML = "CLICK!"

	}
}

function updateTime() {
	var currentTime = new Date();
	var timePassed = (currentTime - startTime) / 1000;
	document.getElementById("timeDisplay").innerHTML = timePassed.toFixed(2);
}



setInterval(updateBackground, 100);