/* Summary:
   1. Number(aStr): converts text to a number
   2. aNumber.toFixed(2): shows 2 decimal places
*/

function calculate() {

    var subtotal = Number(document.getElementById('subtotal').value);
    var gst = 0.05 * subtotal;
    var afterGST = subtotal + gst;

    var tip = Number(document.getElementById("tipType").value);
    var afterTip = afterGST * tip;

    var split = Number(document.getElementById('split').value);

    if (subtotal <= 0 || split <= 0 ||
        document.getElementById('subtotal').value == "" ||
        !Number.isFinite(subtotal) || !Number.isInteger(split)) {

        document.getElementById('firstOutput').innerHTML =
            "Please enter a valid amount and split.";

    } else {

        var eachPerson = afterTip / split;

        document.getElementById('firstOutput').innerHTML =
            "After GST: $" + afterGST.toFixed(2) +
            "<br>After Tip: $" + afterTip.toFixed(2) +
            "<br>Each Person Pays: $" + eachPerson.toFixed(2);
    }
}