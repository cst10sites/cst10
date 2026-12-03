var gameState = "wait"; // "wait", "started", "ended"

    	function react() {
    		// Need to implement
    		// 1. display game over if the button is pressed too soon
    		// 2. stop the timer if the start has already been started
    		// 3. change gameState to "ended"
    		if (gameState == "wait") {
    			document.getElementById('output').innerHTML = "You lost!";
    			gameState = "ended";
    		}

    		if (gameState == "started") {

    			startWatch()
    			document.getElementById('output').innerHTML = "your time";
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
    			// Need to implement:
    			// 0. change background color to red (done)
    			// 1. start the timer
    			// 2. show the timer on the screen; need place in HTML
    			// 3. change gameState to "started"
    			document.body.style.backgroundColor = newColor;
    			document.getElementById("waitButton").innerHTML = "CLICK!"
    			gameState = "started"
    			startTime = new Date();

    		}
    	}


    	// DO NOT MODIFY THIS LINE
    	setInterval(updateBackground, 100);

    	var nClicks = 0;
var startTime = new Date();


function startWatch() {
	/* First Press:
		1. Start button will be renamed to Lap
		2. Print Lap 0 - 0 in lapDisplay
	   Subsequent Presses:
	    1. Print Lap 1 - 1.234 seconds
	   Implication: Need two variables
	    1. nClicks (is increased every time Start button is pressed)
	    2. startTime (gets reset on first press)
	*/
	var currentTime = new Date();

	if (nClicks == 0) {
		// want: reset startTime when first pressed
		startTime = new Date(); 
		// document.getElementById("startButton").innerHTML = "Lap";
		
	}
	else {
		var timePassed = (currentTime - startTime) / 1000;
		var previousLapDisplay = document.getElementById("lapDisplay").innerHTML;

		
	}
	nClicks = nClicks + 1;

}


function updateTime() {
	if (gameState == "started"){
		var currentTime = new Date();
		var timePassed = (currentTime - startTime) / 1000;
		document.getElementById("timeDisplay").innerHTML = timePassed;
}
}
setInterval(updateTime, 100);
