function calculateMaturyAmount(){

    //get input value form the elements
    const principle = parseFloat(document.getElementById('principle').value);
    const interest = parseFloat(document.getElementById('interest').value);
    const tenure = parseFloat(document.getElementById('tenure').value);

    // calculation
    const MaturyAmount = principle + (principle * interest * tenure) / 100;

    // display result
    document.getElementById('result').innerText = `Maturity Amount: ${MaturyAmount.toFixed(2)}`;

}

document.getElementById('calcu').addEventListener('click', calculateMaturyAmount);
console.log("hello")
// calculateMaturyAmount()