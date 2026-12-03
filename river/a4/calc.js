		function calculate() {
			// calculate GST total
			var subtotal = Number(document.getElementById('subtotal').value);
			var gst = 0.05 * subtotal;
			var afterGST = subtotal + gst;
			document.getElementById('firstOutput').innerHTML = afterGST.toFixed(2);
			// display value in firstOutput

			var tipAmount = afterGST * document.getElementById('Tipvalue').value;
			// alert(tipAmount);
			var afterTip = tipAmount + afterGST
			document.getElementById('secondOutput').innerHTML = afterTip.toFixed(2);

			var split = document.getElementById('split').value;
			// alert(tipAmount);
			var final = afterTip / split 
			document.getElementById('thirdOutput').innerHTML = final.toFixed(2);


			

		// rest of the code goes into this function
		}
		/* Summary:
			1. Number(aStr): converts text to a number (for arithmetic)
			2. aNumber.toFixed(2): converts a number to text with 2 decimal places
		*/

		

		// rest of the code goes into this function
		


	