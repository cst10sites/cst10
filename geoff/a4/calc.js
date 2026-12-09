/* Summary:
   1. Number(aStr): converts text to a number (for arithmetic)
   2. aNumber.toFixed(2): converts a number to text with 2 decimal places
*/

function calculate() {
  var text = document.getElementById('subtotal').value;
  var subtotal = Number(text);
  var split = Number(document.getElementById('split').value);

  // MOD: hide NaN. Show a message instead if the input is not valid.
  if (text == "" || isNaN(subtotal) || isNaN(split) || split < 1) {
    document.getElementById('firstOutput').innerHTML = "Please enter a valid subtotal and split.";
    document.getElementById('secondOutput').innerHTML = "";
    document.getElementById('thirdOutput').innerHTML = "";
    return;
  }

  // find the tip percentage
  var tip = 0;
  if (document.getElementById('tip10').checked) {
    tip = 0.10;
  } else if (document.getElementById('tip15').checked) {
    tip = 0.15;
  } else if (document.getElementById('tip20').checked) {
    tip = 0.20;
  }

  // calculate GST total
  var gst = 0.05 * subtotal;
  var afterGST = subtotal + gst;

  // tip is based on the subtotal after GST
  var afterTip = afterGST + afterGST * tip;
  var eachPays = afterTip / split;

  document.getElementById('firstOutput').innerHTML = "After tax: $" + afterGST.toFixed(2);
  document.getElementById('secondOutput').innerHTML = "After tip and tax: $" + afterTip.toFixed(2);
  document.getElementById('thirdOutput').innerHTML = "Each person pays: $" + eachPays.toFixed(2);
}

function resetForm() {
  document.getElementById('subtotal').value = "";
  document.getElementById('tip0').checked = true;
  document.getElementById('split').value = 1;
  document.getElementById('firstOutput').innerHTML = "";
  document.getElementById('secondOutput').innerHTML = "";
  document.getElementById('thirdOutput').innerHTML = "";
}