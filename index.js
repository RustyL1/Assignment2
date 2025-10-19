// 1. Reverse a String
function reverseString() {
    const inputString = document.getElementById('stringInput').value;
    const reversed = inputString.split('').reverse().join('');
    document.getElementById('reversedOutput').textContent = reversed;
}

// 2. Palindrome Checker
function checkPalindrome() {
    const inputNumbers = document.getElementById('palindromeInput').value;
    // Remove characters that are not numbers if the input has numbers.
    const cleanNumbers = inputNumbers.replace(/[^0-9]/g, '');
    const reversedNumbers = cleanNumbers.split('').reverse().join('');

    if (cleanNumbers === reversedNumbers && cleanNumbers !== '') {
        document.getElementById('palindromeOutput').textContent = "It is a palindrome!";
        document.getElementById('palindromeOutput').style.color = "green";
    } else if (cleanNumbers === '') {
        document.getElementById('palindromeOutput').textContent = "Please enter some numbers.";
        document.getElementById('palindromeOutput').style.color = "orange";
    } else {
        document.getElementById('palindromeOutput').textContent = "It is NOT a palindrome.";
        document.getElementById('palindromeOutput').style.color = "red";
    }
}

// 3. Tip Calculator
function calculateTotal() {
    const subtotal = parseFloat(document.getElementById('subtotalInput').value);
    const tipPercentage = parseFloat(document.getElementById('tipPercentageInput').value);

    if (isNaN(subtotal) || isNaN(tipPercentage) || subtotal < 0 || tipPercentage < 0) {
        document.getElementById('totalAmountOutput').textContent = "Please enter valid numbers.";
        document.getElementById('totalAmountOutput').style.color = "orange";
        return;
    }

    const tipAmount = subtotal * (tipPercentage / 100);
    const totalAmount = subtotal + tipAmount;
    document.getElementById('totalAmountOutput').textContent = `$${totalAmount.toFixed(2)}`;
    document.getElementById('totalAmountOutput').style.color = "green";
}