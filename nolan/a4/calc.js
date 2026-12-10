function calculate() {

	var subtotal = Number(document.getElementById('subtotal').value);
	var tipRate = Number(document.getElementById('tip').value);
	var split = Number(document.getElementById('split').value);


	if (split <= 0) {
		document.getElementById('firstOutput').innerHTML = "then u must be washing dishes";
		document.getElementById('secondOutput').innerHTML = "";
		document.getElementById('thirdOutput').innerHTML = "";
		return; 
	}


	var gst = 0.05 * subtotal;
	var afterGST = subtotal + gst;


	var tipAmount = afterGST * tipRate;
	var totalWithTip = afterGST + tipAmount;


	var perPerson = totalWithTip / split;


	document.getElementById('firstOutput').innerHTML = "After Tax (GST): $" + afterGST.toFixed(2);
	document.getElementById('secondOutput').innerHTML = "Total with Tip: $" + totalWithTip.toFixed(2);
	document.getElementById('thirdOutput').innerHTML = "Each Person Pays: $" + perPerson.toFixed(2);
}