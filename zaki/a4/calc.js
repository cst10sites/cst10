
		/* Summary:
			1. Number(aStr): converts text to a number (for arithmetic)
			2. aNumber.toFixed(2): converts a number to text with 2 decimal places
		*/

		function calculate() {
			// calculate GST total
			var subtotal = Number(document.getElementById('subtotal').value);
			var gst = 0.05 * subtotal;
			var afterGST = subtotal + gst;
			document.getElementById('firstOutput').innerHTML = afterGST.toFixed(2);

			var tipPercent = document.getElementById('tipValue').value; // "0", "0.1", etc.
			var tipAmount = Number(tipPercent) * afterGST;
			var afterTip = afterGST + tipAmount;
			alert(afterTip); 

			var tipAmount = afterGST * (document.getElementById('tipValue').value);
            document.getElementById('secondOutput').innerHTML = tipAmount

			


		// rest of the code goes into this function
		}
