/* Summary:
	1. Number(aStr): converts text to a number (for arithmetic)
	2. aNumber.toFixed(2): converts a number to text with 2 decimal places
*/



function calculate() {
	// calculate Split total
	var subtotal = Number(document.getElementById('subtotal').value);
	var gst = 0.05 * subtotal;
	var afterGST = subtotal + gst;
	var afterTip = afterGST * document.getElementById("tipType").value;
	var afterSplit = afterGST / document.getElementById("split").value;

	document.getElementById('firstOutput').innerHTML = "After tax total: " + afterGST.toFixed(2) + "<br>" + "After tip total: " + afterTip.toFixed(2) + "<br>" + "After split total: " + afterSplit.toFixed(2);
}