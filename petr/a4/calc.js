


function calculate() {
	// calculate GST total
	var subtotal = Number(document.getElementById('subtotal').value);
	var gst = 0.05 * subtotal;
	var afterGST = subtotal + gst;
	document.getElementById('firstOutput').innerHTML = "$" + afterGST.toFixed(2);

	// calculate tip total
	var tipPercent = Number(document.getElementById('tip').value);
	var tip = tipPercent * afterGST;
	var afterTip = afterGST + tip;
	document.getElementById('secondOutput').innerHTML = "$" + afterTip.toFixed(2);

	// calculate split
	var split = Number(document.getElementById('split').value);
	var afterSplit = afterTip / split;
	document.getElementById('thirdOutput').innerHTML = "$" + afterSplit.toFixed(2);
}

function resetAll() {
	// clear the inputs
	document.getElementById('subtotal').value = "";
	document.getElementById('tip').value = "0";
	document.getElementById('split').value = "1";

	// clear the outputs
	document.getElementById('firstOutput').innerHTML = "";
	document.getElementById('secondOutput').innerHTML = "";
	document.getElementById('thirdOutput').innerHTML = "";
}
