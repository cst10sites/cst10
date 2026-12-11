	/* Summary:
			1. Number(aStr): converts text to a number (for arithmetic)
			2. aNumber.toFixed(2): converts a number to text with 2 decimal places
		*/

		function calculate() {
			// calculate GST total
			var subtotal = Number(document.getElementById('subtotal').value);
			var tip = Number(document.getElementById("tipQuality").value);
			var gst = 0.05 * subtotal;
			var afterGST = subtotal + gst;
			var afterTip = afterGST * (1 + tip)
			var afterSplit = afterTip / Number(document.getElementById('split').value)
			document.getElementById('firstOutput').innerHTML ="After Tax Total: " + afterGST.toFixed(2);

			document.getElementById('secondOutput').innerHTML ="Total After Tip: " + afterTip.toFixed(2);

			document.getElementById('thirdOutput').innerHTML ="Total After Split: " + afterSplit.toFixed(2);



		// rest of the code goes into this function
		}

		    	setInterval(calculate, 100);
