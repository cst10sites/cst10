		/* Summary:
			1. Number(aStr): converts text to a number (for arithmetic)
			2. aNumber.toFixed(2): converts a number to text with 2 decimal places
		*/

		function calculate() {
			// calculate GST total
			var subtotal = Number(document.getElementById('subtotal').value);
			var gst = 0.05 * subtotal;
			var afterGST = subtotal + gst;
			var afterTip = afterGST * document.getElementById("tipType").value;
			var split = afterTip / Number(document.getElementById('split').value);
			document.getElementById('firstOutput').innerHTML = "After GST: " + afterGST.toFixed(2) + " After Tip: " + afterTip.toFixed(2) + " split: " + split.toFixed(2);

		// rest of the code goes into this function
		}