function calculate() {
	var subtotal = Number(document.getElementById('subtotal').value);
	var gst = 0.05 * subtotal;
	var afterGST = subtotal + gst;

	var tipPercent = 0;
	var tips = document.getElementsByName('tip');
	for (var i = 0; i < tips.length; i++) {
		if (tips[i].checked == true) {
			tipPercent = Number(tips[i].value);
		}
	}

	var afterTip = afterGST + afterGST * tipPercent / 100;

	var split = Number(document.getElementById('split').value);
	var each = afterTip / split;

	document.getElementById('firstOutput').innerHTML = "Amount after tax: $" + afterGST.toFixed(2);
	document.getElementById('secondOutput').innerHTML = "Amount after tip: $" + afterTip.toFixed(2);
	document.getElementById('thirdOutput').innerHTML = "Each person pays: $" + each.toFixed(2);
}

function clearOutput() {
	document.getElementById('firstOutput').innerHTML = "";
	document.getElementById('secondOutput').innerHTML = "";
	document.getElementById('thirdOutput').innerHTML = "";
}
