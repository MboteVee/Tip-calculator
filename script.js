const billAmountInput = document.getElementById('billAmount');
const tipPercentageInput = document.getElementById('tipPercentage');
const numPeopleInput = document.getElementById('numPeople');
const tipAmountDisplay = document.getElementById('tipAmount');
const totalAmountDisplay = document.getElementById('totalAmount');
const perPersonDisplay = document.getElementById('perPerson');
const resetBtn = document.getElementById('resetBtn');
// These lines select the necessary DOM elements for user input and display. They store references to the input fields for bill amount, tip percentage, and number of people, as well as the elements where the calculated tip amount, total amount, and per person amount will be displayed. Additionally, it selects the reset button for later use in resetting the calculator.

function calculateTip() {
    const billAmount = parseFloat(billAmountInput.value) || 0;
    const tipPercentage = parseFloat(tipPercentageInput.value) || 0;
    const numPeople = parseInt(numPeopleInput.value) || 1;
    
    const tipAmount = billAmount * (tipPercentage / 100);
    const totalAmount = billAmount + tipAmount;
    const perPersonAmount = totalAmount / numPeople;
    
    tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
    totalAmountDisplay.textContent = `$${totalAmount.toFixed(2)}`;
    perPersonDisplay.textContent = `$${perPersonAmount.toFixed(2)}`;
    //defines the function that will perform all the tip calculations and update the display elements with the calculated values. It retrieves the input values, performs the necessary calculations, and updates the UI accordingly.
}

function resetCalculator() {
    billAmountInput.value = '';
    tipPercentageInput.value = '';
    numPeopleInput.value = '1';
    calculateTip();
    //clears all input fields and resets the number of people to 1, then calls the calculateTip function to update the display with the reset values. This allows users to start fresh with new inputs after clicking the reset button.
}

billAmountInput.addEventListener('input', calculateTip);
tipPercentageInput.addEventListener('input', calculateTip);
numPeopleInput.addEventListener('input', calculateTip);
resetBtn.addEventListener('click', resetCalculator);

// Initial calculation
calculateTip();