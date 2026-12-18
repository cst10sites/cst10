	function calculate() {
			var subtotal = Number(document.getElementById('subtotal').value);
			var tip = Number(document.getElementById("tipQuality").value);
			var gst = 0.05 * subtotal;
			var afterGST = subtotal + gst;
			var afterTip = afterGST * (1 + tip)
			var afterSplit = afterTip / Number(document.getElementById('split').value)
			document.getElementById('firstOutput').innerHTML ="AFTER TAX TOTAL: " + afterGST.toFixed(2);

			document.getElementById('secondOutput').innerHTML ="TOTAL AFTER TIP: " + afterTip.toFixed(2);

			document.getElementById('thirdOutput').innerHTML ="TOTAL AFTER SPLIT: " + afterSplit.toFixed(2);

		}

		    	setInterval(calculate, 100);